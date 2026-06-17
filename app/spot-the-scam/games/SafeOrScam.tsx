"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, ArrowRight, Check, ShieldCheck, AlertTriangle } from "lucide-react";
import type { GameProps } from "../types";
import styles from "../scam-challenge.module.css";

// ── Mini-game 2: "Safe or Scam" ─────────────────────────────────────────────
// A message appears. Snap-judge it: tap Safe or Scam before the clock runs out.
// Faster = more points. Reports { correct, points } to the Round orchestrator.

const ROUND = {
  sender: "Unknown number",
  text: "Your parcel is held at the depot. Pay the ₹25 customs fee within 2 hours or it returns to sender: track-courier-fee.in",
  isScam: true,
  explain:
    "Couriers don't collect 'customs fees' by SMS link, and the 2-hour clock is pure pressure. Classic delivery scam.",
};

const TOTAL_MS = 8000;
const BASE_POINTS = 150;

type Choice = "safe" | "scam";
type Status = "playing" | "answered";

export default function SafeOrScam({ streak, onComplete }: GameProps) {
  const [status, setStatus] = useState<Status>("playing");
  const [timeLeft, setTimeLeft] = useState(TOTAL_MS);
  const [chosen, setChosen] = useState<Choice | null>(null);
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
        setStatus("answered"); // timed out — counts as wrong
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [status]);

  const pct = Math.max(0, Math.min(100, (timeLeft / TOTAL_MS) * 100));
  const secondsLeft = Math.ceil(timeLeft / 1000);
  const lowTime = pct <= 25;
  const timerColor = pct > 50 ? "#A3E635" : pct > 25 ? "#FBBF24" : "#FB7185";
  const resolved = status === "answered";

  const truth: Choice = ROUND.isScam ? "scam" : "safe";
  const correct = resolved && chosen === truth;

  const choose = (choice: Choice) => {
    if (status !== "playing") return;
    const isRight = choice === truth;
    if (isRight) {
      const bonus = Math.max(0, Math.round(timeLeft / 1000)) * 25;
      const multiplier = streak + 1;
      setGain((BASE_POINTS + bonus) * multiplier);
    } else {
      setShake(true);
      window.setTimeout(() => setShake(false), 450);
    }
    setChosen(choice);
    setStatus("answered");
  };

  const finish = () => onComplete({ correct, points: correct ? gain : 0 });

  const btnState = (choice: Choice) => {
    if (!resolved) return "idle";
    if (choice === truth) return "truth"; // always reveal the right answer
    if (choice === chosen) return "wrongPick"; // the player's wrong pick
    return "dim";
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
          {!resolved ? "Safe or Scam?" : correct ? "Good call." : "Gotcha."}
        </h1>
        {!resolved && <p className="mt-1 text-sm text-violet-200/60">snap judgment · go fast</p>}
      </div>

      {/* Message card */}
      <div
        className={`relative rounded-3xl bg-white p-5 shadow-xl transition-all duration-200 ${
          shake ? styles.shake : ""
        } ${
          resolved ? (correct ? "ring-4 ring-[#A3E635]" : "ring-4 ring-[#FB7185]") : "ring-1 ring-black/5"
        }`}
      >
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-violet-600">
          {ROUND.sender}
        </p>
        <p className="text-[17px] font-medium leading-relaxed text-slate-800">{ROUND.text}</p>

        {correct && (
          <span className={`${styles.floatUp} pointer-events-none absolute -top-3 right-4 text-xl font-extrabold text-[#65a30d]`}>
            +{gain}
          </span>
        )}
      </div>

      {/* Choices */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <ChoiceButton
          label="Safe"
          icon={<ShieldCheck className="h-5 w-5" />}
          tone="safe"
          state={btnState("safe")}
          disabled={resolved}
          onClick={() => choose("safe")}
        />
        <ChoiceButton
          label="Scam"
          icon={<AlertTriangle className="h-5 w-5" />}
          tone="scam"
          state={btnState("scam")}
          disabled={resolved}
          onClick={() => choose("scam")}
        />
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

type BtnState = "idle" | "truth" | "wrongPick" | "dim";

function ChoiceButton({
  label,
  icon,
  tone,
  state,
  disabled,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  tone: "safe" | "scam";
  state: BtnState;
  disabled: boolean;
  onClick: () => void;
}) {
  const base =
    "flex items-center justify-center gap-2 rounded-2xl py-5 text-lg font-extrabold transition-all duration-150";
  const idle =
    tone === "safe"
      ? "bg-emerald-400/10 text-emerald-300 ring-2 ring-emerald-400/40 hover:bg-emerald-400/20 active:scale-95"
      : "bg-rose-400/10 text-rose-300 ring-2 ring-rose-400/40 hover:bg-rose-400/20 active:scale-95";

  const resolvedClass =
    state === "truth"
      ? "bg-emerald-400 text-emerald-950 ring-2 ring-emerald-300"
      : state === "wrongPick"
        ? "bg-rose-400 text-rose-950 ring-2 ring-rose-300"
        : "bg-white/5 text-white/30 ring-1 ring-white/10";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${state === "idle" ? idle : resolvedClass}`}
    >
      {icon}
      {label}
    </button>
  );
}
