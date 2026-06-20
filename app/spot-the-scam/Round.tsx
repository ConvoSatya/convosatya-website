"use client";

import { useState } from "react";
import { Zap, Flame, RotateCcw } from "lucide-react";
import type { GameProps, GameResult } from "./types";
import Landing from "./Landing";
import TapTheRedFlag from "./games/TapTheRedFlag";
import SafeOrScam from "./games/SafeOrScam";
import WhatHappensNext from "./games/WhatHappensNext";
import LightningRound from "./games/LightningRound";
import NameThatScam from "./games/NameThatScam";
import styles from "./scam-challenge.module.css";

// ── Round orchestrator ──────────────────────────────────────────────────────
// A Round is one loop of 5 mini-games sharing a running score + streak. Only 2
// games are built so far; after them we show an interim "more coming" screen.
// The full Round Complete → rank → share flow comes once all 5 games exist.

const GAMES: React.ComponentType<GameProps>[] = [
  TapTheRedFlag,
  SafeOrScam,
  WhatHappensNext,
  LightningRound,
  NameThatScam,
];
const ROUND_SIZE = 5; // a full round will have 5 games

type Phase = "landing" | "playing";

export default function Round() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);

  const handleComplete = (r: GameResult) => {
    setScore((s) => s + r.points);
    setStreak((st) => (r.correct ? st + 1 : 0));
    setCorrect((c) => c + (r.correct ? 1 : 0));
    setIndex((i) => i + 1);
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setStreak(0);
    setCorrect(0);
  };

  // Title card first — the game no longer cold-opens into Game 1.
  if (phase === "landing") {
    return (
      <Shell>
        <Landing onStart={() => setPhase("playing")} />
      </Shell>
    );
  }

  const ActiveGame = index < GAMES.length ? GAMES[index] : null;

  return (
    <Shell>
      <Hud current={index} score={score} streak={streak} />

      {ActiveGame ? (
        <ActiveGame key={index} streak={streak} onComplete={handleComplete} />
      ) : (
        <Interlude score={score} correct={correct} played={GAMES.length} onReplay={reset} />
      )}
    </Shell>
  );
}

/** Persistent top HUD: round label, game-progress dots, score, streak. */
function Hud({ current, score, streak }: { current: number; score: number; streak: number }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-200/80">Round 1</span>
        <span className="flex gap-1">
          {Array.from({ length: ROUND_SIZE }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${
                i < current ? "bg-[#A3E635]" : i === current ? "bg-white" : "bg-white/20"
              }`}
            />
          ))}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-[#22D3EE] px-2.5 py-1 text-xs font-bold text-cyan-950">
          <Zap className="h-3 w-3" />
          {score}
        </span>
        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
            streak > 0 ? "bg-[#FBBF24] text-amber-950" : "bg-white/10 text-white/50"
          }`}
        >
          <Flame className="h-3 w-3" />x{Math.max(1, streak)}
        </span>
      </div>
    </div>
  );
}

/** Interim screen after the games built so far. Real Round Complete + rank +
 *  share comes once all 5 mini-games exist. */
function Interlude({
  score,
  correct,
  played,
  onReplay,
}: {
  score: number;
  correct: number;
  played: number;
  onReplay: () => void;
}) {
  const accuracy = played > 0 ? Math.round((correct / played) * 100) : 0;
  const roundComplete = played >= ROUND_SIZE;
  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
        {roundComplete ? "Round 1 complete" : `${played} of ${ROUND_SIZE} games done`}
      </p>
      <p className={`${styles.scorePop} mt-3 text-6xl font-extrabold text-white`}>{score}</p>
      <p className="mt-1 text-sm text-violet-200/70">points · {accuracy}% accuracy</p>

      <div className="mt-8 w-full rounded-2xl border border-white/10 bg-white/[0.05] p-6">
        <p className="text-lg font-bold text-white">Rank &amp; share card coming next</p>
        <p className="mt-1 text-sm text-violet-200/60">
          All 5 games done. Your detective rank and a shareable score card are the final step.
        </p>
      </div>

      <button
        type="button"
        onClick={onReplay}
        className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-violet-900 transition-transform duration-150 hover:scale-[1.03] active:scale-95"
      >
        <RotateCcw className="h-4 w-4" /> Replay from Game 1
      </button>
    </div>
  );
}

/** Full-screen premium-arcade backdrop. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#1b0b3a] px-5 py-12">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.45),transparent_55%),radial-gradient(circle_at_bottom,rgba(34,211,238,0.18),transparent_50%)]" />
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
