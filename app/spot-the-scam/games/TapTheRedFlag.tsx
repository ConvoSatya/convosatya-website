"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Clock, ArrowRight, Check } from "lucide-react";
import type { GameProps } from "../types";
import styles from "../scam-challenge.module.css";

// ── Mini-game 1: "Tap the Red Flag" ─────────────────────────────────────────
// Scenario appears instantly. Tap the suspicious phrase before the clock runs
// out. Reports { correct, points } up to the Round orchestrator.

type Segment = { text: string; flag?: boolean };

const ROUND = {
  sender: "Unknown number",
  segments: [
    { text: "Your account has been locked. " },
    { text: "Verify within 10 minutes", flag: true },
    { text: " or it will be permanently closed." },
  ] as Segment[],
  explain: "Real banks never put you on a countdown. Manufactured urgency is the #1 scam tell.",
};

const TOTAL_MS = 12000;
const BASE_POINTS = 200;
const WRONG_PENALTY_MS = 800;

type Status = "playing" | "won" | "timeout";

interface Token {
  id: string;
  text: string;
  flag: boolean;
}

export default function TapTheRedFlag({ streak, onComplete }: GameProps) {
  const [status, setStatus] = useState<Status>("playing");
  const [timeLeft, setTimeLeft] = useState(TOTAL_MS);
  const [gain, setGain] = useState(0);
  const [wonId, setWonId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const timeRef = useRef(TOTAL_MS);

  const tokens = useMemo<Token[]>(() => {
    const out: Token[] = [];
    ROUND.segments.forEach((seg, si) => {
      if (seg.flag) {
        out.push({ id: `s${si}`, text: seg.text, flag: true });
      } else {
        seg.text.split(/(\s+)/).forEach((w, wi) => {
          if (w.trim() === "") return;
          out.push({ id: `s${si}w${wi}`, text: w, flag: false });
        });
      }
    });
    return out;
  }, []);

  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      const next = Math.max(0, timeRef.current - 50);
      timeRef.current = next;
      setTimeLeft(next);
      if (next <= 0) {
        window.clearInterval(id);
        setStatus("timeout");
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [status]);

  const pct = Math.max(0, Math.min(100, (timeLeft / TOTAL_MS) * 100));
  const secondsLeft = Math.ceil(timeLeft / 1000);
  const lowTime = pct <= 25;
  const timerColor = pct > 50 ? "#A3E635" : pct > 25 ? "#FBBF24" : "#FB7185";
  const resolved = status !== "playing";

  const handleTap = (token: Token) => {
    if (status !== "playing") return;
    if (token.flag) {
      const bonus = Math.max(0, Math.round(timeLeft / 1000)) * 30;
      const multiplier = streak + 1;
      const gained = (BASE_POINTS + bonus) * multiplier;
      setGain(gained);
      setWonId(token.id);
      setStatus("won");
    } else {
      setWrongId(token.id);
      setShake(true);
      const reduced = Math.max(0, timeRef.current - WRONG_PENALTY_MS);
      timeRef.current = reduced;
      setTimeLeft(reduced);
      window.setTimeout(() => {
        setShake(false);
        setWrongId((w) => (w === token.id ? null : w));
      }, 450);
    }
  };

  const finish = () => onComplete({ correct: status === "won", points: status === "won" ? gain : 0 });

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
          {status === "won" ? "Nailed it." : status === "timeout" ? "Time's up." : "Tap the red flag"}
        </h1>
        {!resolved && <p className="mt-1 text-sm text-violet-200/60">one tap · trust your gut</p>}
      </div>

      {/* Message card */}
      <div
        className={`relative rounded-3xl bg-white p-5 shadow-xl transition-all duration-200 ${
          shake ? styles.shake : ""
        } ${
          status === "won"
            ? "ring-4 ring-[#A3E635]"
            : status === "timeout"
              ? "ring-4 ring-[#FB7185]"
              : "ring-1 ring-black/5"
        }`}
      >
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-violet-600">
          {ROUND.sender}
        </p>
        <p className="text-[17px] font-medium leading-relaxed text-slate-800">
          {tokens.map((t) => {
            const isWon = wonId === t.id;
            const isWrong = wrongId === t.id;
            const revealTimeout = status === "timeout" && t.flag;
            return (
              <span
                key={t.id}
                onClick={() => handleTap(t)}
                className={`mr-1 inline-block rounded-md px-1 ${
                  resolved ? "cursor-default" : "cursor-pointer"
                } ${
                  isWon
                    ? `${styles.flagWin} bg-emerald-200 font-bold text-emerald-900 ring-2 ring-emerald-500`
                    : revealTimeout
                      ? "bg-rose-200 font-bold text-rose-900 ring-2 ring-rose-400"
                      : isWrong
                        ? "bg-rose-200 text-rose-900"
                        : !resolved
                          ? "transition-colors hover:bg-violet-100 active:bg-violet-200"
                          : ""
                }`}
              >
                {t.text}
              </span>
            );
          })}
        </p>

        {status === "won" && (
          <span className={`${styles.floatUp} pointer-events-none absolute -top-3 right-4 text-xl font-extrabold text-[#65a30d]`}>
            +{gain}
          </span>
        )}
      </div>

      {/* Resolution */}
      {resolved && (
        <div className={`${styles.pop} mt-6`}>
          <div
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${
              status === "won" ? "bg-[#A3E635]/15 text-[#bef264]" : "bg-[#FB7185]/15 text-[#fda4af]"
            }`}
          >
            {status === "won" && <Check className="h-4 w-4 shrink-0" />}
            <span>
              {status === "won" ? `+${gain} points!  ` : ""}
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
