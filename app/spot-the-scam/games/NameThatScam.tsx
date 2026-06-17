"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, ArrowRight, Check } from "lucide-react";
import type { GameProps } from "../types";
import styles from "../scam-challenge.module.css";

// ── Mini-game 5: "Name That Scam" ───────────────────────────────────────────
// A scam message is shown. Identify which category it belongs to from 4 chips.
// Tests recognition of the underlying playbook, not just "is it bad".

interface Category {
  id: string;
  label: string;
  correct?: boolean;
}

const ROUND = {
  sender: "Unknown number",
  text: "I made ₹8 lakh this month with a guaranteed crypto strategy. Start with just ₹20,000 and I'll personally guide you. Trust me 📈",
  prompt: "Name that scam",
  options: [
    { id: "a", label: "Investment scam", correct: true },
    { id: "b", label: "Lottery scam" },
    { id: "c", label: "Romance scam" },
    { id: "d", label: "Job scam" },
  ] as Category[],
  explain:
    "Guaranteed returns + a personal 'guide' + an upfront deposit = the investment scam playbook. No real strategy is risk-free.",
};

const TOTAL_MS = 10000;
const BASE_POINTS = 200;

type Status = "playing" | "answered";

export default function NameThatScam({ streak, onComplete }: GameProps) {
  const [status, setStatus] = useState<Status>("playing");
  const [timeLeft, setTimeLeft] = useState(TOTAL_MS);
  const [chosen, setChosen] = useState<string | null>(null);
  const [gain, setGain] = useState(0);
  const [shake, setShake] = useState(false);
  const timeRef = useRef(TOTAL_MS);

  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      const next = Math.max(0, timeRef.current - 50);
      timeRef.current = next;
      setTimeLeft(next);
      if (next <= 0) {
        window.clearInterval(id);
        setChosen(null);
        setStatus("answered");
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [status]);

  const pct = Math.max(0, Math.min(100, (timeLeft / TOTAL_MS) * 100));
  const secondsLeft = Math.ceil(timeLeft / 1000);
  const lowTime = pct <= 25;
  const timerColor = pct > 50 ? "#A3E635" : pct > 25 ? "#FBBF24" : "#FB7185";
  const resolved = status === "answered";

  const correctOption = ROUND.options.find((o) => o.correct)!;
  const correct = resolved && chosen === correctOption.id;

  const pick = (id: string) => {
    if (status !== "playing") return;
    const isRight = id === correctOption.id;
    if (isRight) {
      const bonus = Math.max(0, Math.round(timeLeft / 1000)) * 25;
      const multiplier = streak + 1;
      setGain((BASE_POINTS + bonus) * multiplier);
    } else {
      setShake(true);
      window.setTimeout(() => setShake(false), 450);
    }
    setChosen(id);
    setStatus("answered");
  };

  const finish = () => onComplete({ correct, points: correct ? gain : 0 });

  const optClass = (o: Category) => {
    if (!resolved) return "bg-white/[0.06] text-white ring-1 ring-white/15 hover:bg-white/[0.12] active:scale-[0.98]";
    if (o.correct) return "bg-emerald-400 text-emerald-950 ring-2 ring-emerald-300 font-bold";
    if (o.id === chosen) return "bg-rose-400 text-rose-950 ring-2 ring-rose-300 font-bold";
    return "bg-white/[0.03] text-white/30 ring-1 ring-white/10";
  };

  return (
    <>
      {/* Timer */}
      <div className="mb-7 flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/15">
          <div
            className={`h-full rounded-full ${lowTime && !resolved ? styles.timerPulse : ""}`}
            style={{ width: `${pct}%`, backgroundColor: timerColor, transition: "width 0.1s linear" }}
          />
        </div>
        <span
          className={`flex w-9 items-center gap-1 text-sm font-bold tabular-nums ${
            lowTime && !resolved ? "text-[#FB7185]" : "text-white/70"
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {secondsLeft}
        </span>
      </div>

      {/* Prompt */}
      <div className="mb-5 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {!resolved ? "Name that scam" : correct ? "You know the playbook." : "Not quite."}
        </h1>
        {!resolved && <p className="mt-1 text-sm text-violet-200/60">what kind of scam is this?</p>}
      </div>

      {/* Message card */}
      <div
        className={`relative rounded-3xl bg-white p-5 shadow-xl transition-all duration-200 ${
          shake ? styles.shake : ""
        } ${resolved ? (correct ? "ring-4 ring-[#A3E635]" : "ring-4 ring-[#FB7185]") : "ring-1 ring-black/5"}`}
      >
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-violet-600">{ROUND.sender}</p>
        <p className="text-[17px] font-medium leading-relaxed text-slate-800">{ROUND.text}</p>

        {correct && (
          <span className={`${styles.floatUp} pointer-events-none absolute -top-3 right-4 text-xl font-extrabold text-[#65a30d]`}>
            +{gain}
          </span>
        )}
      </div>

      {/* Category chips */}
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {ROUND.options.map((o) => (
          <button
            key={o.id}
            type="button"
            disabled={resolved}
            onClick={() => pick(o.id)}
            className={`rounded-2xl px-3 py-4 text-center text-[15px] font-semibold transition-all duration-150 ${optClass(o)}`}
          >
            {o.label}
          </button>
        ))}
      </div>

      {/* Resolution */}
      {resolved && (
        <div className={`${styles.pop} mt-6`}>
          <div
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${
              correct ? "bg-[#A3E635]/15 text-[#bef264]" : "bg-[#FB7185]/15 text-[#fda4af]"
            }`}
          >
            {correct && <Check className="h-4 w-4 shrink-0" />}
            <span>
              {correct ? `+${gain} points!  ` : ""}
              {ROUND.explain}
            </span>
          </div>

          <button
            type="button"
            onClick={finish}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-violet-900 transition-transform duration-150 hover:scale-[1.02] active:scale-95"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
