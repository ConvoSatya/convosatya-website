"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, ArrowRight, Check, ShieldCheck, AlertTriangle, Flame, Zap } from "lucide-react";
import type { GameProps } from "../types";
import styles from "../scam-challenge.module.css";

// ── Mini-game 4: "Lightning Round" ──────────────────────────────────────────
// 5 one-line scenarios, ONE shared fast clock. Tap Safe or Scam as fast as you
// can; consecutive correct answers build a combo. Rolls up into a single result.
// The speed/pressure peak of the round.

interface Scenario {
  id: string;
  text: string;
  isScam: boolean;
}

const SCENARIOS: Scenario[] = [
  { id: "l1", text: "Your OTP is 458921. Share it with our agent to verify.", isScam: true },
  { id: "l2", text: "Amazon: Your order #402-118 has shipped. Track it in the app.", isScam: false },
  { id: "l3", text: "URGENT: Click to claim your ₹10,000 lottery prize now!", isScam: true },
  { id: "l4", text: "Mom, this is my new number. Send ₹5,000 fast, I'll explain later.", isScam: true },
  { id: "l5", text: "Your electricity bill of ₹1,240 is due on the 25th. Pay via the official app.", isScam: false },
];

const TOTAL_MS = 15000;
const PER_CORRECT = 80;
const COMBO_BONUS = 30;
const PASS_MARK = 3;

type Choice = "safe" | "scam";
// "intro" gates the clock so players are warned it's rapid-fire BEFORE it ticks.
type Status = "intro" | "playing" | "finished";

export default function LightningRound({ streak, onComplete }: GameProps) {
  const [status, setStatus] = useState<Status>("intro");
  const [timeLeft, setTimeLeft] = useState(TOTAL_MS);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<("correct" | "wrong")[]>([]);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [flash, setFlash] = useState<"correct" | "wrong" | null>(null);
  const [locked, setLocked] = useState(false);
  const [gain, setGain] = useState(0);
  const timeRef = useRef(TOTAL_MS);

  // Shared countdown for the whole set.
  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      const next = Math.max(0, timeRef.current - 50);
      timeRef.current = next;
      setTimeLeft(next);
      if (next <= 0) {
        window.clearInterval(id);
        setStatus("finished");
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [status]);

  const correctCount = results.filter((r) => r === "correct").length;

  // Compute the final score once the set ends.
  useEffect(() => {
    if (status !== "finished") return;
    const passed = correctCount >= PASS_MARK;
    const multiplier = passed ? streak + 1 : 1;
    const timeBonus = passed ? Math.max(0, Math.round(timeRef.current / 1000)) * 10 : 0;
    setGain((correctCount * PER_CORRECT + bestCombo * COMBO_BONUS + timeBonus) * multiplier);
  }, [status, correctCount, bestCombo, streak]);

  const pct = Math.max(0, Math.min(100, (timeLeft / TOTAL_MS) * 100));
  const secondsLeft = Math.ceil(timeLeft / 1000);
  const lowTime = pct <= 30;
  const timerColor = pct > 55 ? "#A3E635" : pct > 30 ? "#FBBF24" : "#FB7185";

  const answer = (choice: Choice) => {
    if (status !== "playing" || locked) return;
    const sc = SCENARIOS[idx];
    const right = (choice === "scam") === sc.isScam;

    setLocked(true);
    setFlash(right ? "correct" : "wrong");
    setResults((r) => [...r, right ? "correct" : "wrong"]);
    if (right) {
      setCombo((k) => {
        const nk = k + 1;
        setBestCombo((b) => Math.max(b, nk));
        return nk;
      });
    } else {
      setCombo(0);
    }

    window.setTimeout(() => {
      setFlash(null);
      setLocked(false);
      if (idx + 1 >= SCENARIOS.length) {
        setStatus("finished");
      } else {
        setIdx(idx + 1);
      }
    }, 320);
  };

  const passed = correctCount >= PASS_MARK;
  const finish = () => onComplete({ correct: passed, points: passed ? gain : correctCount * PER_CORRECT });
  const current = SCENARIOS[idx];

  // ── Intro ────────────────────────────────────────────────────────────────
  // Warn the player it's rapid-fire BEFORE the clock starts. The timer only
  // begins once they tap "I'm ready", so nobody is caught off guard.
  if (status === "intro") {
    return (
      <div className={`${styles.pop} flex flex-col items-center text-center`}>
        <span className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-[#FBBF24] to-[#FB7185] shadow-[0_14px_40px_-8px_rgba(251,191,36,0.7)] ring-1 ring-white/25">
          <Zap className="h-10 w-10 fill-white text-white" strokeWidth={2} />
        </span>

        <h1 className="mt-6 text-4xl font-black tracking-tight text-white">Lightning Round</h1>
        <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-violet-100/75">
          <span className="font-bold text-[#FBBF24]">5 messages back-to-back</span>, one shared
          15-second clock. Tap <span className="font-semibold text-emerald-300">Safe</span> or{" "}
          <span className="font-semibold text-rose-300">Scam</span> as fast as you can — speed
          builds your combo.
        </p>

        <div className="mt-5 flex items-center gap-2 rounded-full bg-[#FBBF24]/15 px-4 py-2 text-sm font-bold text-[#FBBF24]">
          <Flame className="h-4 w-4" />
          Don't overthink it. Go fast.
        </div>

        <button
          type="button"
          onClick={() => setStatus("playing")}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-extrabold text-violet-900 transition-transform duration-150 hover:scale-[1.02] active:scale-95"
        >
          I'm ready
          <Zap className="h-4 w-4 fill-violet-900" />
        </button>
      </div>
    );
  }

  // ── Finished ───────────────────────────────────────────────────────────────
  if (status === "finished") {
    return (
      <div className={`${styles.pop} flex flex-col items-center text-center`}>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {passed ? "Lightning fast." : "Too quick to call."}
        </h1>
        <p className={`${styles.scorePop} mt-4 text-5xl font-extrabold text-white`}>
          {correctCount}
          <span className="text-2xl text-white/40"> / {SCENARIOS.length}</span>
        </p>
        <p className="mt-1 text-sm text-violet-200/70">
          correct · best combo x{bestCombo}
        </p>

        <div
          className={`mt-6 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${
            passed ? "bg-[#A3E635]/15 text-[#bef264]" : "bg-[#FB7185]/15 text-[#fda4af]"
          }`}
        >
          {passed && <Check className="h-4 w-4 shrink-0" />}
          <span>+{passed ? gain : correctCount * PER_CORRECT} points!</span>
        </div>

        <button
          type="button"
          onClick={finish}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-violet-900 transition-transform duration-150 hover:scale-[1.02] active:scale-95"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  // ── Playing ──────────────────────────────────────────────────────────────
  return (
    <>
      {/* Shared timer */}
      <div className="mb-6 flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/15">
          <div
            className={`h-full rounded-full ${lowTime ? styles.timerPulse : ""}`}
            style={{ width: `${pct}%`, backgroundColor: timerColor, transition: "width 0.1s linear" }}
          />
        </div>
        <span
          className={`flex w-9 items-center gap-1 text-sm font-bold tabular-nums ${
            lowTime ? "text-[#FB7185]" : "text-white/70"
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {secondsLeft}
        </span>
      </div>

      {/* Title + combo + pips */}
      <div className="mb-5 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Lightning Round</h1>
        <div className="mt-2 flex items-center justify-center gap-3">
          <span className="flex gap-1.5">
            {SCENARIOS.map((s, i) => (
              <span
                key={s.id}
                className={`h-2 w-2 rounded-full ${
                  results[i] === "correct"
                    ? "bg-[#A3E635]"
                    : results[i] === "wrong"
                      ? "bg-[#FB7185]"
                      : i === idx
                        ? "bg-white"
                        : "bg-white/20"
                }`}
              />
            ))}
          </span>
          {combo > 1 && (
            <span className="flex items-center gap-1 text-xs font-bold text-[#FBBF24]">
              <Flame className="h-3.5 w-3.5" />
              {combo}x combo
            </span>
          )}
        </div>
      </div>

      {/* Scenario card */}
      <div
        className={`flex min-h-[120px] items-center justify-center rounded-3xl bg-white p-5 text-center shadow-xl transition-all duration-150 ${
          flash === "correct"
            ? "ring-4 ring-[#A3E635]"
            : flash === "wrong"
              ? `${styles.shake} ring-4 ring-[#FB7185]`
              : "ring-1 ring-black/5"
        }`}
      >
        <p className="text-[17px] font-semibold leading-relaxed text-slate-800">{current.text}</p>
      </div>

      {/* Choices */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={locked}
          onClick={() => answer("safe")}
          className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-400/10 py-5 text-lg font-extrabold text-emerald-300 ring-2 ring-emerald-400/40 transition-all duration-100 hover:bg-emerald-400/20 active:scale-95 disabled:opacity-60"
        >
          <ShieldCheck className="h-5 w-5" />
          Safe
        </button>
        <button
          type="button"
          disabled={locked}
          onClick={() => answer("scam")}
          className="flex items-center justify-center gap-2 rounded-2xl bg-rose-400/10 py-5 text-lg font-extrabold text-rose-300 ring-2 ring-rose-400/40 transition-all duration-100 hover:bg-rose-400/20 active:scale-95 disabled:opacity-60"
        >
          <AlertTriangle className="h-5 w-5" />
          Scam
        </button>
      </div>
    </>
  );
}
