"use client";

import { useEffect, useState } from "react";
import { X, PartyPopper } from "lucide-react";
import styles from "../scam-challenge.module.css";

// Starting waitlist count shown in the CTA. On submit we show position + 1.
const WAITLIST_BASE = 247;

/** Early-access waitlist capture. V1 has no backend: submit logs to console
 *  and shows a success state. Fields: name + email. */
export default function WaitlistModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Close on Escape for accessibility / quick exit.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // V1: no API. Just acknowledge locally.
    console.log("[Spot the Scam] waitlist signup:", { name, email });
    setSubmitted(true);
  };

  const canSubmit = name.trim().length > 0 && /\S+@\S+\.\S+/.test(email);

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Join the early access waitlist"
      onClick={onClose}
    >
      <div
        className={`${styles.screenIn} relative w-full max-w-md rounded-3xl border border-white/10 bg-[#0a0f1a] p-6 sm:p-8`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <h3 className="text-xl font-semibold text-white">Join Early Access</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              FAUST detects these patterns in real conversations — before money moves.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                autoComplete="name"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 focus:border-[#2EC4B6]/60 focus:outline-none"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                autoComplete="email"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 focus:border-[#2EC4B6]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!canSubmit}
                className="mt-1 w-full rounded-xl bg-gradient-to-r from-[#2EC4B6] to-[#3B82F6] px-6 py-3.5 text-[15px] font-semibold text-[#001b18] transition-transform duration-150 enabled:hover:scale-[1.02] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Join Waitlist
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center py-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2EC4B6]/15 text-[#2EC4B6]">
              <PartyPopper className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">
              You&apos;re on the waitlist.
            </h3>
            <p className="mt-2 text-sm text-white/60">
              You are{" "}
              <span className="font-semibold text-[#2EC4B6]">#{WAITLIST_BASE + 1}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/[0.08]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export { WAITLIST_BASE };
