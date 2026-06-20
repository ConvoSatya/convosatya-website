"use client";

import { useState } from "react";
import { Zap, Flame, RotateCcw, ArrowRight, Star } from "lucide-react";
import type { GameResult, GameStep } from "./types";
import { ROUNDS, type RoundDef } from "./data/rounds";
import Landing from "./Landing";
import TapTheRedFlag from "./games/TapTheRedFlag";
import SafeOrScam from "./games/SafeOrScam";
import WhatHappensNext from "./games/WhatHappensNext";
import LightningRound from "./games/LightningRound";
import NameThatScam from "./games/NameThatScam";
import styles from "./scam-challenge.module.css";

// ── Round orchestrator ──────────────────────────────────────────────────────
// Walks the player through ROUNDS in order. Score + streak CARRY across rounds
// (one running game). Each round opens with an intro card (theme + difficulty)
// and ends with a complete card → Continue to the next round, or the finale.

type Phase = "landing" | "intro" | "playing" | "complete" | "finale";

export default function Round() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [roundIndex, setRoundIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  // Running totals (carried across rounds).
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalPlayed, setTotalPlayed] = useState(0);

  // Per-round tallies, reset when a round begins.
  const [roundCorrect, setRoundCorrect] = useState(0);
  const [roundStartScore, setRoundStartScore] = useState(0);

  const round = ROUNDS[roundIndex];
  const steps = round.steps;
  const isLastRound = roundIndex >= ROUNDS.length - 1;

  const beginRound = () => {
    setStepIndex(0);
    setRoundCorrect(0);
    setRoundStartScore(score);
    setPhase("playing");
  };

  const handleComplete = (r: GameResult) => {
    setScore((s) => s + r.points);
    setStreak((st) => (r.correct ? st + 1 : 0));
    setTotalPlayed((p) => p + 1);
    if (r.correct) {
      setRoundCorrect((c) => c + 1);
      setTotalCorrect((c) => c + 1);
    }
    if (stepIndex + 1 < steps.length) {
      setStepIndex((i) => i + 1);
    } else {
      setPhase("complete");
    }
  };

  const continueNext = () => {
    if (!isLastRound) {
      setRoundIndex((i) => i + 1);
      setPhase("intro");
    } else {
      setPhase("finale");
    }
  };

  const restart = () => {
    setRoundIndex(0);
    setStepIndex(0);
    setScore(0);
    setStreak(0);
    setTotalCorrect(0);
    setTotalPlayed(0);
    setRoundCorrect(0);
    setRoundStartScore(0);
    setPhase("intro");
  };

  // ── Landing ────────────────────────────────────────────────────────────────
  if (phase === "landing") {
    return (
      <Shell>
        <Landing onStart={() => setPhase("intro")} />
      </Shell>
    );
  }

  // ── Round intro ──────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <Shell>
        <RoundIntro round={round} carriedScore={score} onBegin={beginRound} />
      </Shell>
    );
  }

  // ── Round complete ─────────────────────────────────────────────────────────
  if (phase === "complete") {
    return (
      <Shell>
        <RoundComplete
          round={round}
          roundPoints={score - roundStartScore}
          roundCorrect={roundCorrect}
          roundTotal={steps.length}
          totalScore={score}
          isLast={isLastRound}
          nextTitle={isLastRound ? null : ROUNDS[roundIndex + 1].title}
          onContinue={continueNext}
        />
      </Shell>
    );
  }

  // ── Finale ─────────────────────────────────────────────────────────────────
  if (phase === "finale") {
    return (
      <Shell>
        <Finale
          totalScore={score}
          totalCorrect={totalCorrect}
          totalPlayed={totalPlayed}
          onReplay={restart}
        />
      </Shell>
    );
  }

  // ── Playing ────────────────────────────────────────────────────────────────
  const activeStep: GameStep = steps[stepIndex];
  return (
    <Shell>
      <Hud roundNumber={round.number} step={stepIndex} total={steps.length} score={score} streak={streak} />
      <StepView key={`${roundIndex}-${stepIndex}`} step={activeStep} streak={streak} onComplete={handleComplete} />
    </Shell>
  );
}

/** Renders the mini-game for a step, passing its typed content. The discriminated
 *  union on `kind` keeps each component's content strongly typed. */
function StepView({
  step,
  streak,
  onComplete,
}: {
  step: GameStep;
  streak: number;
  onComplete: (result: GameResult) => void;
}) {
  switch (step.kind) {
    case "tap-flag":
      return <TapTheRedFlag content={step.content} streak={streak} onComplete={onComplete} />;
    case "safe-scam":
      return <SafeOrScam content={step.content} streak={streak} onComplete={onComplete} />;
    case "what-next":
      return <WhatHappensNext content={step.content} streak={streak} onComplete={onComplete} />;
    case "lightning":
      return <LightningRound content={step.content} streak={streak} onComplete={onComplete} />;
    case "name-scam":
      return <NameThatScam content={step.content} streak={streak} onComplete={onComplete} />;
  }
}

/** Persistent top HUD: round label, step-progress dots, score, streak. */
function Hud({
  roundNumber,
  step,
  total,
  score,
  streak,
}: {
  roundNumber: number;
  step: number;
  total: number;
  score: number;
  streak: number;
}) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-200/80">
          Round {roundNumber}
        </span>
        <span className="flex gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${
                i < step ? "bg-[#A3E635]" : i === step ? "bg-white" : "bg-white/20"
              }`}
            />
          ))}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-[#22D3EE] px-2.5 py-1 text-xs font-bold text-cyan-950">
          <Zap className="h-3 w-3" />
          {score.toLocaleString()}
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

/** Difficulty stars (filled up to `level`, out of 5). */
function DifficultyStars({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < level ? "fill-[#A3E635] text-[#A3E635]" : "fill-white/10 text-white/15"}`}
        />
      ))}
    </span>
  );
}

/** Round-intro card: theme + difficulty, before the round's games begin. */
function RoundIntro({
  round,
  carriedScore,
  onBegin,
}: {
  round: RoundDef;
  carriedScore: number;
  onBegin: () => void;
}) {
  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#A3E635]">
        Round {round.number}
      </span>

      <h1 className="mt-6 text-5xl font-black tracking-tight text-white">{round.title}</h1>
      <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-violet-100/70">{round.tagline}</p>

      <div className="mt-6 flex items-center gap-3 rounded-full bg-white/[0.05] px-5 py-2.5">
        <span className="text-[11px] font-bold uppercase tracking-widest text-violet-200/60">Difficulty</span>
        <DifficultyStars level={round.difficulty} />
      </div>

      {round.number > 1 && (
        <p className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-violet-50/80">
          <Zap className="h-4 w-4 text-[#22D3EE]" />
          {carriedScore.toLocaleString()} points carried in
        </p>
      )}

      <button
        type="button"
        onClick={onBegin}
        className={`${styles.ctaPulse} group mt-9 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#A3E635] to-[#22D3EE] px-8 py-5 text-lg font-black uppercase tracking-wide text-[#0e1b14] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]`}
      >
        Start round
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}

/** Round-complete card: round result + running total + Continue. */
function RoundComplete({
  round,
  roundPoints,
  roundCorrect,
  roundTotal,
  totalScore,
  isLast,
  nextTitle,
  onContinue,
}: {
  round: RoundDef;
  roundPoints: number;
  roundCorrect: number;
  roundTotal: number;
  totalScore: number;
  isLast: boolean;
  nextTitle: string | null;
  onContinue: () => void;
}) {
  const accuracy = roundTotal > 0 ? Math.round((roundCorrect / roundTotal) * 100) : 0;
  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
        Round {round.number} complete
      </p>
      <p className={`${styles.scorePop} mt-3 text-6xl font-extrabold text-white`}>
        {totalScore.toLocaleString()}
      </p>
      <p className="mt-1 text-sm text-violet-200/70">
        +{roundPoints.toLocaleString()} this round · {accuracy}% accuracy
      </p>

      <div className="mt-7 flex items-center gap-2 rounded-2xl bg-[#A3E635]/12 px-5 py-3 text-sm font-semibold text-[#bef264]">
        <Flame className="h-4 w-4 shrink-0" />
        {roundCorrect} of {roundTotal} caught — {isLast ? "final round done!" : "keep the streak alive."}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="group mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-8 py-5 text-lg font-black text-violet-900 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
      >
        {isLast ? "See results" : `Continue · ${nextTitle}`}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}

/** Finale after the last round. Minimal for now — the rank reveal lands here. */
function Finale({
  totalScore,
  totalCorrect,
  totalPlayed,
  onReplay,
}: {
  totalScore: number;
  totalCorrect: number;
  totalPlayed: number;
  onReplay: () => void;
}) {
  const accuracy = totalPlayed > 0 ? Math.round((totalCorrect / totalPlayed) * 100) : 0;
  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">All rounds complete</p>
      <p className={`${styles.scorePop} mt-3 text-6xl font-extrabold text-white`}>
        {totalScore.toLocaleString()}
      </p>
      <p className="mt-1 text-sm text-violet-200/70">
        final score · {totalCorrect}/{totalPlayed} caught · {accuracy}% accuracy
      </p>

      <div className="mt-8 w-full rounded-2xl border border-white/10 bg-white/[0.05] p-6">
        <p className="text-lg font-bold text-white">Your detective rank lands here</p>
        <p className="mt-1 text-sm text-violet-200/60">
          The rank reveal is the next step — for now, here's your final score.
        </p>
      </div>

      <button
        type="button"
        onClick={onReplay}
        className="mt-6 flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-violet-900 transition-transform duration-150 hover:scale-[1.03] active:scale-95"
      >
        <RotateCcw className="h-4 w-4" /> Play again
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
