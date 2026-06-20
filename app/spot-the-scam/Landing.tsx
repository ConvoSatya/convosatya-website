"use client";

import { ShieldAlert, Zap, Clock, Flag, Play } from "lucide-react";
import styles from "./scam-challenge.module.css";

// ── Landing screen ───────────────────────────────────────────────────────────
// The game's title card — a premium arcade splash that hooks the player and
// drops them into Round 1 with one big Play tap. No site branding here; this is
// pure game surface. Radar-ping emblem + drifting scam bubbles set the mood.

const FEATURES = [
  { icon: Flag, label: "Tap the red flags" },
  { icon: Clock, label: "Beat the clock" },
  { icon: Zap, label: "Build your streak" },
];

// Faint scam snippets drifting behind the hero for depth/atmosphere.
const DECOY_BUBBLES = [
  { text: "Your account is locked ⚠️", className: "left-[-6%] top-[8%] -rotate-6", delay: "0s" },
  { text: "You won ₹10,00,000!", className: "right-[-8%] top-[22%] rotate-6", delay: "1.1s" },
  { text: "Pay the customs fee now", className: "left-[-4%] top-[58%] rotate-3", delay: "2s" },
  { text: "Send me the OTP", className: "right-[-6%] top-[68%] -rotate-3", delay: "0.6s" },
];

export default function Landing({ onStart }: { onStart: () => void }) {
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

        {/* Feature pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {FEATURES.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[13px] font-semibold text-violet-100/85"
            >
              <Icon className="h-4 w-4 text-[#22D3EE]" />
              {label}
            </span>
          ))}
        </div>

        {/* Play CTA with a bright "FREE" sticker to lower the barrier to play */}
        <div className="relative mt-7 w-full">
          <span className={`${styles.freeTag} absolute -right-2 -top-3 z-10 rotate-[8deg] rounded-full bg-[#FBBF24] px-3.5 py-1.5 text-xs font-black uppercase tracking-widest text-amber-950 shadow-[0_6px_20px_-4px_rgba(251,191,36,0.8)] ring-4 ring-[#1b0b3a]`}>
            Free
          </span>
          <button
            type="button"
            onClick={onStart}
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
