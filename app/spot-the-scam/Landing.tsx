"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldAlert, Play, ChevronDown, Check } from "lucide-react";
import type { AgeGroup, PlayerCountry, PlayerProfile } from "./types";
import styles from "./scam-challenge.module.css";

// ── Landing screen ───────────────────────────────────────────────────────────
// The game's title card — a premium arcade splash that hooks the player and
// drops them into Round 1 with one big Play tap. No site branding here; this is
// pure game surface. Radar-ping emblem + drifting scam bubbles set the mood.
//
// Country (horizontal 3-button row, auto-detected via IP with a manual
// override saved to localStorage) and age group (dropdown, defaults to
// 25–39) capture the player profile before Play. Content targeting by these
// fields is a later step for country-specific rounds beyond what's already
// authored — this screen just collects them and hands them up via onStart.

const DEFAULT_AGE_GROUP: AgeGroup = "25-39";
const DEFAULT_COUNTRY: PlayerCountry = "US";
const COUNTRY_STORAGE_KEY = "sts:country";

const AGE_GROUPS: { value: AgeGroup; label: string }[] = [
  { value: "under-18", label: "Under 18" },
  { value: "18-24", label: "18–24" },
  { value: "25-39", label: "25–39" },
  { value: "40-59", label: "40–59" },
  { value: "60-plus", label: "60+" },
];

const COUNTRIES: { value: PlayerCountry; flag: string; label: string }[] = [
  { value: "US", flag: "🇺🇸", label: "USA" },
  { value: "IN", flag: "🇮🇳", label: "India" },
  { value: "BD", flag: "🇧🇩", label: "Bangladesh" },
];

function isPlayerCountry(value: string): value is PlayerCountry {
  return COUNTRIES.some((c) => c.value === value);
}

/** Auto-detects the visitor's country from their IP, via a free/keyless geo
 *  lookup. Resolves to "US" whenever detection isn't possible: no network,
 *  the lookup fails or times out, the country isn't one we support, or we're
 *  running on localhost (geo-IP is meaningless for a local/private address). */
async function detectCountryFromIP(): Promise<PlayerCountry> {
  if (typeof window === "undefined") return DEFAULT_COUNTRY;

  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".local")) {
    return DEFAULT_COUNTRY;
  }

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3000);
    const res = await fetch("https://ipapi.co/json/", { signal: controller.signal });
    window.clearTimeout(timeout);
    if (!res.ok) return DEFAULT_COUNTRY;
    const data = await res.json();
    const code = typeof data?.country_code === "string" ? data.country_code.toUpperCase() : "";
    return isPlayerCountry(code) ? code : DEFAULT_COUNTRY;
  } catch {
    return DEFAULT_COUNTRY; // network error, timeout, or blocked request
  }
}

// Faint scam snippets drifting behind the hero for depth/atmosphere.
const DECOY_BUBBLES = [
  { text: "Your account is locked ⚠️", className: "left-[-6%] top-[8%] -rotate-6", delay: "0s" },
  { text: "You won ₹10,00,000!", className: "right-[-8%] top-[22%] rotate-6", delay: "1.1s" },
  { text: "Pay the customs fee now", className: "left-[-4%] top-[58%] rotate-3", delay: "2s" },
  { text: "Send me the OTP", className: "right-[-6%] top-[68%] -rotate-3", delay: "0.6s" },
];

export default function Landing({
  onStart,
  defaultCountry,
  defaultAgeGroup,
}: {
  onStart: (profile: PlayerProfile) => void;
  /** Pre-selects the country, e.g. from the ?country= query param (testing).
   *  When set, this wins outright — no auto-detect, no localStorage read. */
  defaultCountry?: PlayerCountry;
  /** Pre-selects the age group, e.g. from the ?age= query param (testing). */
  defaultAgeGroup?: AgeGroup;
}) {
  const [country, setCountry] = useState<PlayerCountry>(defaultCountry ?? DEFAULT_COUNTRY);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(defaultAgeGroup ?? DEFAULT_AGE_GROUP);

  // Resolve the starting country once: an explicit test override wins outright;
  // otherwise prefer a previously SAVED manual choice; otherwise auto-detect
  // from IP (see detectCountryFromIP — falls back to "US" whenever detection
  // isn't possible). Only a manual tap ever writes to localStorage.
  useEffect(() => {
    if (defaultCountry) return;

    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(COUNTRY_STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (saved && isPlayerCountry(saved)) {
      setCountry(saved);
      return;
    }

    let cancelled = false;
    detectCountryFromIP().then((detected) => {
      if (!cancelled) setCountry(detected);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectCountry = (value: PlayerCountry) => {
    setCountry(value);
    try {
      window.localStorage.setItem(COUNTRY_STORAGE_KEY, value);
    } catch {
      // localStorage unavailable (private mode, etc.) — selection still works
      // for this session, it just won't persist across visits.
    }
  };

  const handlePlay = () => onStart({ country, ageGroup });
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Drifting scam-bubble atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {DECOY_BUBBLES.map((b) => (
          <span
            key={b.text}
            className={`${styles.floatBubble} absolute whitespace-nowrap rounded-2xl rounded-tl-sm bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/25 ring-1 ring-white/5 ${b.className}`}
            style={{ animationDelay: b.delay }}
          >
            {b.text}
          </span>
        ))}
      </div>

      <div className={styles.screenIn}>
        {/* Hero emblem with radar pings */}
        <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
          <span className={`${styles.pingRing} absolute inset-0 rounded-full border border-[#22D3EE]/40`} />
          <span className={`${styles.pingRing} ${styles.pingDelay} absolute inset-0 rounded-full border border-[#A3E635]/30`} />
          <div className={`${styles.emblemGlow} absolute inset-2 -z-10 rounded-full`} />
          <div className="flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-[#7C3AED] via-[#6366F1] to-[#22D3EE] shadow-[0_18px_50px_-10px_rgba(124,58,237,0.8)] ring-1 ring-white/25">
            <ShieldAlert className="h-12 w-12 text-white drop-shadow" strokeWidth={2.2} />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-6xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl">
          Spot the
          <span className="mt-1 block bg-gradient-to-r from-[#A3E635] via-[#22D3EE] to-[#818CF8] bg-clip-text pb-1 text-transparent">
            Scam
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-[18rem] text-base leading-relaxed text-violet-100/70">
          Can you catch the scam before it catches you?
        </p>

        {/* Player profile selectors — pre-filled, changeable */}
        <div className="mt-6 flex w-full flex-col gap-2.5">
          <CountrySelect value={country} onChange={handleSelectCountry} />
          <AgeGroupSelect value={ageGroup} onChange={setAgeGroup} />
        </div>

        {/* Play CTA with a bright "FREE" sticker to lower the barrier to play */}
        <div className="relative mt-7 w-full">
          <span className={`${styles.freeTag} absolute -right-2 -top-3 z-10 rotate-[8deg] rounded-full bg-[#FBBF24] px-3.5 py-1.5 text-xs font-black uppercase tracking-widest text-amber-950 shadow-[0_6px_20px_-4px_rgba(251,191,36,0.8)] ring-4 ring-[#1b0b3a]`}>
            Free
          </span>
          <button
            type="button"
            onClick={handlePlay}
            className={`${styles.ctaPulse} group flex w-full items-center justify-center gap-3 rounded-3xl bg-gradient-to-r from-[#A3E635] to-[#22D3EE] px-8 py-5 text-xl font-black uppercase tracking-wide text-[#0e1b14] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]`}
          >
            <Play className="h-6 w-6 fill-[#0e1b14] transition-transform group-hover:translate-x-1" />
            Play
          </button>
        </div>

        <p className="mt-4 text-sm font-semibold text-violet-50/90">
          No sign-up <span className="text-[#A3E635]">·</span> 2 minutes
        </p>
      </div>
    </div>
  );
}

/** Horizontal 3-button country row — always one row, equal-width, on phone
 *  and laptop alike. Not a dropdown, per design: all options stay visible so
 *  the auto-detected pick is obvious at a glance. */
function CountrySelect({ value, onChange }: { value: PlayerCountry; onChange: (v: PlayerCountry) => void }) {
  return (
    <div className="grid w-full grid-cols-3 gap-2">
      {COUNTRIES.map((c) => {
        const selected = c.value === value;
        return (
          <button
            key={c.value}
            type="button"
            onClick={() => onChange(c.value)}
            aria-pressed={selected}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl border px-1 py-2.5 transition-colors ${
              selected
                ? "border-[#A3E635]/60 bg-[#A3E635]/15 text-[#A3E635]"
                : "border-white/10 bg-white/[0.05] text-white/60 hover:bg-white/[0.08]"
            }`}
          >
            <span className="text-lg leading-none">{c.flag}</span>
            <span className="text-[11px] font-bold leading-none">{c.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Fully custom age-group dropdown — native <select> menus can't be themed
 *  consistently across browsers, so this renders its own styled panel. */
function AgeGroupSelect({ value, onChange }: { value: AgeGroup; onChange: (v: AgeGroup) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  const current = AGE_GROUPS.find((o) => o.value === value);

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
          open ? "border-[#22D3EE]/50 bg-white/[0.08]" : "border-white/10 bg-white/[0.05] hover:bg-white/[0.07]"
        }`}
      >
        <span className="text-xs font-semibold text-violet-100/70">Age group</span>
        <span className="flex items-center gap-1 text-sm font-bold text-white">
          {current?.label}
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#22D3EE] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {open && (
        <div
          className={`${styles.pop} absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-white/10 bg-[#241246] p-1 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]`}
        >
          {AGE_GROUPS.map((o) => {
            const selected = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                  selected ? "bg-[#A3E635]/15 text-[#A3E635]" : "text-white/80 hover:bg-white/[0.07]"
                }`}
              >
                {o.label}
                {selected && <Check className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
