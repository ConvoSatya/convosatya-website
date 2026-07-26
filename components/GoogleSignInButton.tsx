"use client";

import { useEffect, useRef, useState } from "react";

const GIS_SRC = "https://accounts.google.com/gsi/client";
const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

type CredentialResponse = { credential?: string };

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: Record<string, unknown>) => void;
          renderButton: (el: HTMLElement, options: Record<string, unknown>) => void;
          prompt: () => void;
          cancel: () => void;
        };
      };
    };
    __gisScriptPromise?: Promise<void>;
  }
}

function GoogleGIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.89 2.68-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.97 10.72A5.41 5.41 0 0 1 3.69 9c0-.6.1-1.18.28-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.47.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
      />
    </svg>
  );
}

function loadGisScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject();
  if (window.__gisScriptPromise) return window.__gisScriptPromise;

  window.__gisScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById("gis-client") as HTMLScriptElement | null;
    if (existing) {
      if (window.google?.accounts?.id) resolve();
      else {
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () => reject());
      }
      return;
    }
    const script = document.createElement("script");
    script.id = "gis-client";
    script.src = GIS_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject();
    document.head.appendChild(script);
  });
  return window.__gisScriptPromise;
}

/**
 * "Sign in with Google" using Google Identity Services: a rendered GIS button
 * (FedCM-enabled) plus an optional One Tap auto-prompt. On success it posts the
 * ID token credential to /api/auth/google/id-token and redirects.
 *
 * If GIS can't load or NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set, it falls back to
 * the classic redirect OAuth link (/api/auth/google/start).
 */
export default function GoogleSignInButton({
  next = "/",
  label = "Continue with Google",
  oneTap = true,
  minWidth = 200,
  compact = false,
}: {
  next?: string;
  label?: string;
  /** Also fire the One Tap auto-prompt. */
  oneTap?: boolean;
  /** Floor for the rendered GIS button's width in px. Default (200) matches
   *  every existing caller's behavior exactly — pass a smaller value (e.g.
   *  170) only when the wrapping container is intentionally narrower, so a
   *  more compact button can render below the usual 200px floor. */
  minWidth?: number;
  /** Tighter fallback-button padding + a smaller Google icon, for narrow
   *  (~170-200px) usages like the Spot the Scam Challenge Complete card.
   *  Default false keeps every existing caller's fallback look unchanged.
   *  Only affects the redirect-link fallback — the primary GIS-rendered
   *  button's own padding/icon are set by Google's script, not by us. */
  compact?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"loading" | "gis" | "fallback">(
    CLIENT_ID ? "loading" : "fallback"
  );
  const [error, setError] = useState<string | null>(null);

  const fallbackHref = `/api/auth/google/start?next=${encodeURIComponent(next)}`;

  async function handleCredential(response: CredentialResponse) {
    const credential = response?.credential;
    if (!credential) return;
    setError(null);
    try {
      const res = await fetch("/api/auth/google/id-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential, next }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data?.message || "Google sign-in failed.");
      }
      window.location.href = data.next || next || "/";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed.");
    }
  }

  useEffect(() => {
    if (!CLIENT_ID) return;
    let cancelled = false;

    loadGisScript()
      .then(() => {
        if (cancelled) return;
        const id = window.google?.accounts?.id;
        const el = containerRef.current;
        if (!id || !el) {
          setMode("fallback");
          return;
        }
        id.initialize({
          client_id: CLIENT_ID,
          callback: handleCredential,
          use_fedcm_for_prompt: true,
          auto_select: false,
          cancel_on_tap_outside: true,
        });
        const width = Math.min(Math.max(el.clientWidth || 320, minWidth), 400);
        id.renderButton(el, {
          type: "standard",
          theme: "outline",
          // "medium" is Google's smaller preset (shorter box, smaller font)
          // for the compact usage; every existing caller keeps "large".
          size: compact ? "medium" : "large",
          shape: "pill",
          text: "continue_with",
          logo_alignment: "left",
          width,
        });
        setMode("gis");
        if (oneTap) {
          try {
            id.prompt();
          } catch {
            /* One Tap is best-effort; the button still works. */
          }
        }
      })
      .catch(() => {
        if (!cancelled) setMode("fallback");
      });

    return () => {
      cancelled = true;
      try {
        window.google?.accounts?.id?.cancel();
      } catch {
        /* noop */
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full">
      {/* GIS renders its button into this container when ready. */}
      <div
        ref={containerRef}
        className={`flex w-full justify-center ${mode === "gis" ? "block" : "hidden"}`}
      />

      {mode !== "gis" &&
        (compact ? (
          <a
            href={fallbackHref}
            className="flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3 text-xs font-semibold text-slate-900 no-underline transition hover:bg-slate-200"
          >
            <GoogleGIcon size={14} />
            {label}
          </a>
        ) : (
          <a
            href={fallbackHref}
            className="relative flex w-full items-center justify-center rounded-xl bg-white px-12 py-3 text-sm font-medium text-slate-900 no-underline transition hover:bg-slate-200"
          >
            <span className="absolute left-4 flex items-center">
              <GoogleGIcon />
            </span>
            {label}
          </a>
        ))}

      {error && (
        <p className="mt-2 text-xs leading-4 text-red-300" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
