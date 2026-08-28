"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getActiveLenis } from "@/lib/lenis";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [sessionReady, setSessionReady] = useState(false);

  // Tap-to-toggle menus. Touch devices (iOS/iPadOS) have no hover, so the
  // dropdowns must open on tap, not on :hover. Desktop keeps hover via CSS.
  const [productOpen, setProductOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const productRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  // Send users back to the area they signed in from: OSM, FAUST, or
  // wherever they were (landing for "/"). Falls back to landing on auth pages.
  const authNext = (() => {
    const p = pathname || "/";
    if (p.startsWith("/osm") || p.startsWith("/products/osm")) return "/osm";
    if (p.startsWith("/faust") || p.startsWith("/products/faust")) return "/faust-demo";
    if (
      p.startsWith("/login") ||
      p.startsWith("/register") ||
      p.startsWith("/choose-username") ||
      p.startsWith("/admin")
    )
      return "/";
    return p;
  })();
  const loginHref = `/login?next=${encodeURIComponent(authNext)}`;

  const scrollToTop = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      const lenis = getActiveLenis();
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  async function handleLogout() {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // ignore network errors; still send the user home
    }
    window.location.href = "/";
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when tapping/clicking outside them. pointerdown fires reliably
  // on iOS for taps anywhere, unlike a document "click" handler.
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (productRef.current && !productRef.current.contains(target)) {
        setProductOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/session", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data) {
          setLoggedIn(Boolean(data.loggedIn));
          setAvatarUrl(typeof data.avatar_url === "string" ? data.avatar_url : "");
        }
        setSessionReady(true);
      })
      .catch(() => {
        if (!cancelled) setSessionReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <nav
      className={`cs-navbar-glass fixed top-0 w-full z-[1000] border-b border-white/[0.08] transition-[background-color,box-shadow] duration-300 ease-out ${scrolled
        ? "bg-[rgba(4,12,11,0.76)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_4px_20px_rgba(0,0,0,0.3)]"
        : "bg-[rgba(4,12,11,0.48)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        }`}
    >
      {/* Glass backdrop-filter (with the -webkit- prefix Safari still
          needs) lives in a plain <style> tag rather than a Tailwind
          utility class, since it's the one property here Tailwind can't
          reliably guarantee cross-browser. Slightly less blur on small
          screens keeps this affordable on lower-end mobile GPUs. */}
      <style>{`
        .cs-navbar-glass {
          backdrop-filter: blur(18px) saturate(130%);
          -webkit-backdrop-filter: blur(18px) saturate(130%);
        }
        @media (max-width: 639px) {
          .cs-navbar-glass {
            backdrop-filter: blur(12px) saturate(130%);
            -webkit-backdrop-filter: blur(12px) saturate(130%);
          }
        }
      `}</style>

      {/* Container matches the hero grid so the logo lines up with the headline */}
      <div className="mx-auto flex h-[var(--navbar-h)] max-w-[1220px] items-center justify-between px-5 sm:px-8">
        {/* Left: Logo + Brand */}
        <Link
          href="/"
          onClick={scrollToTop}
          className="flex items-center gap-2 no-underline cursor-pointer group"
        >
          <Image
            src="/ConvoSatya.png"
            alt="ConvoSatya logo"
            width={28}
            height={28}
            priority
            className="group-hover:scale-105 active:scale-95 transition-transform"
          />
          <span className="text-base sm:text-xl tracking-tight">
            <span className="font-semibold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.08)]">Convo</span>
            <span className="font-bold bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(34,197,94,0.25)]">Satya</span>
          </span>
        </Link>

        {/* Right: Nav */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
          {/* Product dropdown (hover on desktop, tap on touch) */}
          <div className="group relative" ref={productRef}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={productOpen}
              onClick={() => {
                setProductOpen((open) => !open);
                setAccountOpen(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1 bg-transparent text-[rgba(255,255,255,0.85)] text-sm font-medium tracking-wide transition-all duration-200 hover:text-white no-underline"
            >
              Product
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* pt-3 keeps a hover bridge between the trigger and the menu */}
            <div
              className={`absolute right-0 top-full z-50 pt-3 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${productOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
            >
              <div className="min-w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#101017] p-2 shadow-2xl shadow-black/40">
                <Link
                  href="/products/faust"
                  onClick={() => setProductOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-teal-400/10 no-underline"
                >
                  <span className="block text-sm font-medium text-white">FAUST</span>
                  <span className="mt-0.5 block text-xs text-slate-400">
                    Spot scams across full conversations
                  </span>
                </Link>
                <Link
                  href="/products/osm"
                  onClick={() => setProductOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-purple-400/10 no-underline"
                >
                  <span className="block text-sm font-medium text-white">OSM</span>
                  <span className="mt-0.5 block text-xs text-slate-400">
                    Your own social media with AI agents
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Signed out: a plain Log In button. Signed in: the avatar menu.
              Both are held back until /api/session resolves so a signed-in
              visitor never sees a "Log In" button flash on first paint. */}
          {!sessionReady ? (
            <div className="h-9" aria-hidden />
          ) : loggedIn ? (
            <div className="group relative" ref={accountRef}>
              <button
                type="button"
                aria-label="Account menu"
                aria-haspopup="true"
                aria-expanded={accountOpen}
                onClick={() => {
                  setAccountOpen((open) => !open);
                  setProductOpen(false);
                }}
                className="flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/15 text-[rgba(255,255,255,0.85)] transition hover:border-white/30 hover:text-white"
              >
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt="Account"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
                  </svg>
                )}
              </button>

              <div
                className={`absolute right-0 top-full z-50 pt-3 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${accountOpen ? "visible opacity-100" : "invisible opacity-0"
                  }`}
              >
                <div className="min-w-[180px] overflow-hidden rounded-2xl border border-white/10 bg-[#101017] p-2 shadow-2xl shadow-black/40">
                  <Link href="/account" onClick={() => setAccountOpen(false)} className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white no-underline">
                    Account
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      handleLogout();
                    }}
                    className="block w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white no-underline"
                  >
                    Log out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href={loginHref}
              className="inline-flex h-9 items-center rounded-full border border-white/60 bg-transparent px-3.5 text-sm font-medium text-white no-underline transition-colors hover:border-white sm:px-4"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
// touch-friendly navbar: dropdowns open on tap (iOS/iPadOS) and hover (desktop)
