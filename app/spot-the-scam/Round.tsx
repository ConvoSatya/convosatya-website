"use client";

import { useState } from "react";
import {
  Zap,
  Flame,
  RotateCcw,
  ArrowRight,
  Star,
  ListChecks,
  Share2,
  ChevronLeft,
  Check,
  X,
  Link2,
  ExternalLink,
} from "lucide-react";
import type { AgeGroup, GameResult, GameStep, PlayerCountry, PlayerProfile } from "./types";
import type { RoundDef } from "./data/rounds";
import { getRoundsFor } from "./data/content-registry";
import Landing from "./Landing";
import TapTheRedFlag from "./games/TapTheRedFlag";
import SafeOrScam from "./games/SafeOrScam";
import WhatHappensNext from "./games/WhatHappensNext";
import LightningRound from "./games/LightningRound";
import NameThatScam from "./games/NameThatScam";
import styles from "./scam-challenge.module.css";

// ── Round orchestrator ──────────────────────────────────────────────────────
// Walks the player through a 3-round SESSION, then ends at Challenge Complete
// — there is no Round 4. Score + streak CARRY across the session's rounds.
// Each round opens with an intro card (theme + difficulty) and ends with a
// complete card → Continue to the next round, or Challenge Complete after
// round 3.
//
// Which round pool plays is resolved from (country, ageGroup) via the content
// registry — country has no UI selector yet, so it comes from initialCountry
// (the ?country= query param) or defaults to "US". Age group comes from the
// landing screen's selector (or the ?age= query param as its default).
//
// A "session" is a rotating window of SESSION_SIZE rounds drawn from the
// resolved pool. "Play Another Set" advances the window so a pool bigger than
// SESSION_SIZE serves different rounds on replay — still labeled Round 1/2/3,
// never Round 4+ (displayRoundNumber always resets to 1, independent of which
// underlying rounds got rotated in).
//
// Some pools declare a `maxSets` cap (see content-registry.ts) — e.g. the
// US/under-18 pool has exactly 2 sets of all-new content. For those pools:
//   - After a non-final set's round 3, phase goes to "setComplete" (a light
//     result screen with ONE "Play One More Set" button) instead of the full
//     Challenge Complete screen.
//   - After the FINAL set's round 3, phase goes to "finale" as usual, but
//     Challenge Complete hides "Play Another Set" — the challenge just ends.
// Pools without `maxSets` (the default content, and any other pool that
// doesn't opt in) keep today's behavior exactly: every session end goes
// straight to "finale", which always offers "Play Another Set".

const SESSION_SIZE = 3;

// Public, canonical URL for the game — used by every share surface (LinkedIn,
// X, copy-link, native share) so they all point at the same page.
const GAME_URL = "https://www.convosatya.com/spot-the-scam";

/** LinkedIn can't prefill post text via its share link (by design), so this
 *  caption is copied to the clipboard instead — the player pastes it in. */
function buildLinkedInCaption(score: number, accuracy: number) {
  return `I tried the Spot the Scam challenge and scored ${score.toLocaleString()} with ${accuracy}% accuracy.\nSome of these scams were harder to spot than I expected. Can you beat my score?`;
}

/** X's compose window CAN prefill text, unlike LinkedIn. */
function buildXText(score: number, accuracy: number) {
  return `I scored ${score.toLocaleString()} with ${accuracy}% accuracy in Spot the Scam. Some were harder than expected 👀 Can you beat me?`;
}

// ── Anonymous unique-player counting ────────────────────────────────────────
// One random id per browser, persisted in localStorage — never anything
// identifying. The server enforces "count once per browser" via a conditional
// DynamoDB transaction, so it's safe to call this on every Play click; a
// replay from the same browser just sends the same id and the server no-ops.

const ANON_ID_KEY = "sts:anonId";

function getAnonymousId(): string {
  if (typeof window === "undefined") return "";
  try {
    let id = window.localStorage.getItem(ANON_ID_KEY);
    if (!id) {
      id = crypto.randomUUID();
      window.localStorage.setItem(ANON_ID_KEY, id);
    }
    return id;
  } catch {
    return ""; // localStorage unavailable (private mode, etc.) — skip counting
  }
}

/** Fire-and-forget: never blocks or delays the Play → intro transition, and
 *  never changes anything the player sees. */
function recordPlayerCount() {
  const anonymousId = getAnonymousId();
  if (!anonymousId) return;
  fetch("/api/player-count", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ anonymousId }),
  }).catch(() => {});
}

type Phase = "landing" | "intro" | "playing" | "complete" | "setComplete" | "finale" | "review";

/** A missed mini-game step, recorded for the "Review Missed Clues" screen. */
interface MissedEntry {
  step: GameStep;
  displayRound: number;
}

export default function Round({
  initialCountry,
  initialAgeGroup,
}: {
  initialCountry?: PlayerCountry;
  initialAgeGroup?: AgeGroup;
} = {}) {
  const [phase, setPhase] = useState<Phase>("landing");
  const [roundIndex, setRoundIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  // Collected on the landing screen; combined with country to pick a dataset.
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  // Which SESSION_SIZE-round window is active; advances on Play Another Set.
  const [setOffset, setSetOffset] = useState(0);

  // Running totals (carried across the session's rounds).
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalPlayed, setTotalPlayed] = useState(0);
  const [missed, setMissed] = useState<MissedEntry[]>([]);

  // Per-round tallies, reset when a round begins.
  const [roundCorrect, setRoundCorrect] = useState(0);
  const [roundStartScore, setRoundStartScore] = useState(0);

  // Landing's own selection (once Play is tapped) wins; before that, fall
  // back to the ?country= query param (testing), then "US".
  const country: PlayerCountry = profile?.country ?? initialCountry ?? "US";
  const { rounds: activeRounds, maxSets } = getRoundsFor(country, profile?.ageGroup);

  // Exactly SESSION_SIZE rounds, drawn starting at setOffset (wraps around
  // when the pool is smaller than the window, or when the window runs past
  // the end of the pool).
  const sessionRounds: RoundDef[] = Array.from(
    { length: Math.min(SESSION_SIZE, activeRounds.length) },
    (_, i) => activeRounds[(setOffset + i) % activeRounds.length]
  );

  const round = sessionRounds[roundIndex];
  const steps = round.steps;
  const isLastRound = roundIndex >= sessionRounds.length - 1;
  // Always 1..SESSION_SIZE — the displayed round number never depends on
  // which underlying round got rotated in, so a replay is never "Round 4".
  const displayRoundNumber = roundIndex + 1;

  // 0-based index of the current SESSION_SIZE-round set. For pools with a
  // maxSets cap, this tells us whether there's another set to offer next.
  const currentSet = Math.floor(setOffset / SESSION_SIZE);
  const isLastSet = maxSets === undefined || currentSet + 1 >= maxSets;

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
    } else {
      setMissed((m) => [...m, { step: steps[stepIndex], displayRound: displayRoundNumber }]);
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
    } else if (isLastSet) {
      setPhase("finale");
    } else {
      // More sets left in this pool (e.g. Set A done, Set B still ahead) —
      // a lighter result screen with just "Play One More Set", not the full
      // Challenge Complete (no Share/Review/Waitlist yet).
      setPhase("setComplete");
    }
  };

  /** Restarts from Round 1. Advances the session window so a bigger pool
   *  serves different rounds where available (see SESSION_SIZE comment). */
  const playAnotherSet = () => {
    setSetOffset((o) => (o + SESSION_SIZE) % activeRounds.length);
    setRoundIndex(0);
    setStepIndex(0);
    setScore(0);
    setStreak(0);
    setTotalCorrect(0);
    setTotalPlayed(0);
    setRoundCorrect(0);
    setRoundStartScore(0);
    setMissed([]);
    setPhase("intro");
  };

  // ── Landing ────────────────────────────────────────────────────────────────
  if (phase === "landing") {
    return (
      <Shell>
        <Landing
          defaultCountry={initialCountry}
          defaultAgeGroup={initialAgeGroup}
          onStart={(p) => {
            setProfile(p);
            setPhase("intro");
            recordPlayerCount();
          }}
        />
      </Shell>
    );
  }

  // ── Round intro ──────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <Shell>
        <RoundIntro round={round} displayNumber={displayRoundNumber} carriedScore={score} onBegin={beginRound} />
      </Shell>
    );
  }

  // ── Round complete ─────────────────────────────────────────────────────────
  if (phase === "complete") {
    return (
      <Shell>
        <RoundComplete
          round={round}
          displayNumber={displayRoundNumber}
          roundPoints={score - roundStartScore}
          roundCorrect={roundCorrect}
          roundTotal={steps.length}
          totalScore={score}
          isLast={isLastRound}
          nextTitle={isLastRound ? null : sessionRounds[roundIndex + 1].title}
          onContinue={continueNext}
        />
      </Shell>
    );
  }

  // ── Set complete (more sets left in this pool — NOT the final result) ──────
  if (phase === "setComplete") {
    return (
      <Shell>
        <SetComplete totalScore={score} totalCorrect={totalCorrect} totalPlayed={totalPlayed} onPlayAnother={playAnotherSet} />
      </Shell>
    );
  }

  // ── Challenge complete (final result — no more sets in this pool) ──────────
  if (phase === "finale") {
    return (
      <Shell>
        <ChallengeComplete
          totalScore={score}
          totalCorrect={totalCorrect}
          totalPlayed={totalPlayed}
          missedCount={missed.length}
          allowReplay={maxSets === undefined}
          onPlayAnother={playAnotherSet}
          onReview={() => setPhase("review")}
        />
      </Shell>
    );
  }

  // ── Review missed clues ──────────────────────────────────────────────────
  if (phase === "review") {
    return (
      <Shell>
        <MissedReview missed={missed} onBack={() => setPhase("finale")} />
      </Shell>
    );
  }

  // ── Playing ────────────────────────────────────────────────────────────────
  const activeStep: GameStep = steps[stepIndex];
  return (
    <Shell>
      <Hud roundNumber={displayRoundNumber} step={stepIndex} total={steps.length} score={score} streak={streak} />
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

/** Pulls a short label + the scenario message + its explanation out of any
 *  step, for the Missed Clues review. Lightning Round has no single message
 *  or per-scenario explanation (it's a pass/fail set), so it gets a generic
 *  note instead. */
function describeStep(step: GameStep): { label: string; message: string; explain: string } {
  switch (step.kind) {
    case "tap-flag":
      return {
        label: "Tap the Red Flag",
        message: step.content.segments.map((s) => s.text).join(""),
        explain: step.content.explain,
      };
    case "safe-scam":
      return { label: "Safe or Scam", message: step.content.text, explain: step.content.explain };
    case "what-next":
      return { label: "What Happens Next?", message: step.content.lines.join(" "), explain: step.content.explain };
    case "lightning":
      return {
        label: "Lightning Round",
        message: `${step.content.scenarios.length} rapid-fire scenarios`,
        explain: "Speed matters, but read every message fully before tapping Safe or Scam.",
      };
    case "name-scam":
      return { label: "Name That Scam", message: step.content.text, explain: step.content.explain };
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
  displayNumber,
  carriedScore,
  onBegin,
}: {
  round: RoundDef;
  displayNumber: number;
  carriedScore: number;
  onBegin: () => void;
}) {
  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#A3E635]">
        Round {displayNumber}
      </span>

      <h1 className="mt-6 text-5xl font-black tracking-tight text-white">{round.title}</h1>
      <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-violet-100/70">{round.tagline}</p>

      <div className="mt-6 flex items-center gap-3 rounded-full bg-white/[0.05] px-5 py-2.5">
        <span className="text-[11px] font-bold uppercase tracking-widest text-violet-200/60">Difficulty</span>
        <DifficultyStars level={round.difficulty} />
      </div>

      {displayNumber > 1 && (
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
  displayNumber,
  roundPoints,
  roundCorrect,
  roundTotal,
  totalScore,
  isLast,
  nextTitle,
  onContinue,
}: {
  round: RoundDef;
  displayNumber: number;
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
        Round {displayNumber} complete
      </p>
      <p className={`${styles.scorePop} mt-3 text-6xl font-extrabold text-white`}>
        {totalScore.toLocaleString()}
      </p>
      <p className="mt-1 text-sm text-violet-200/70">
        +{roundPoints.toLocaleString()} this round · {accuracy}% accuracy
      </p>
      {roundCorrect < roundTotal && (
        <p className="mt-1 text-xs text-violet-200/45">Most people miss at least one scam.</p>
      )}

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

/** Interim result screen shown when a pool has more sets left (e.g. Set A
 *  just finished, Set B is still ahead). Deliberately lighter than Challenge
 *  Complete — just the result and ONE "Play One More Set" button, no Share /
 *  Review / Waitlist yet (those are reserved for the true final screen). */
function SetComplete({
  totalScore,
  totalCorrect,
  totalPlayed,
  onPlayAnother,
}: {
  totalScore: number;
  totalCorrect: number;
  totalPlayed: number;
  onPlayAnother: () => void;
}) {
  const accuracy = totalPlayed > 0 ? Math.round((totalCorrect / totalPlayed) * 100) : 0;
  const missedTotal = Math.max(0, totalPlayed - totalCorrect);

  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Set complete</p>
      <p className={`${styles.scorePop} mt-3 text-6xl font-extrabold text-white`}>
        {totalScore.toLocaleString()}
      </p>
      <p className="mt-1 text-sm text-violet-200/70">{accuracy}% accuracy</p>

      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#A3E635]/12 px-4 py-3.5">
          <p className="flex items-center justify-center gap-1.5 text-2xl font-extrabold text-[#bef264]">
            <Check className="h-5 w-5" />
            {totalCorrect}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#bef264]/80">scams caught</p>
        </div>
        <div className="rounded-2xl bg-[#FB7185]/12 px-4 py-3.5">
          <p className="flex items-center justify-center gap-1.5 text-2xl font-extrabold text-[#fda4af]">
            <X className="h-5 w-5" />
            {missedTotal}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#fda4af]/80">scams missed</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onPlayAnother}
        className={`${styles.ctaPulse} mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#A3E635] to-[#22D3EE] px-8 py-5 text-lg font-black uppercase tracking-wide text-[#0e1b14] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]`}
      >
        <RotateCcw className="h-5 w-5" />
        Play One More Set
      </button>
    </div>
  );
}

/** End-of-session screen: final score/accuracy/caught/missed, then Play
 *  Another Set (when the pool allows more) / Review Missed Clues / Share
 *  Score, then a subtle FAUST waitlist section below (deliberately less
 *  prominent than the results). */
function ChallengeComplete({
  totalScore,
  totalCorrect,
  totalPlayed,
  missedCount,
  allowReplay,
  onPlayAnother,
  onReview,
}: {
  totalScore: number;
  totalCorrect: number;
  totalPlayed: number;
  missedCount: number;
  /** False for pools with a maxSets cap that's been reached — the challenge
   *  just ends, no "Play Another Set" offered (see content-registry.ts). */
  allowReplay: boolean;
  onPlayAnother: () => void;
  onReview: () => void;
}) {
  const accuracy = totalPlayed > 0 ? Math.round((totalCorrect / totalPlayed) * 100) : 0;
  const missedTotal = Math.max(0, totalPlayed - totalCorrect);
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <div className={`${styles.screenIn} flex flex-col items-center text-center`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Challenge Complete</p>
      <p className={`${styles.scorePop} mt-3 text-6xl font-extrabold text-white`}>
        {totalScore.toLocaleString()}
      </p>
      <p className="mt-1 text-sm text-violet-200/70">final score · {accuracy}% accuracy</p>

      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#A3E635]/12 px-4 py-3.5">
          <p className="flex items-center justify-center gap-1.5 text-2xl font-extrabold text-[#bef264]">
            <Check className="h-5 w-5" />
            {totalCorrect}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#bef264]/80">scams caught</p>
        </div>
        <div className="rounded-2xl bg-[#FB7185]/12 px-4 py-3.5">
          <p className="flex items-center justify-center gap-1.5 text-2xl font-extrabold text-[#fda4af]">
            <X className="h-5 w-5" />
            {missedTotal}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#fda4af]/80">scams missed</p>
        </div>
      </div>

      {allowReplay && (
        <button
          type="button"
          onClick={onPlayAnother}
          className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#A3E635] to-[#22D3EE] px-8 py-5 text-lg font-black uppercase tracking-wide text-[#0e1b14] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
        >
          <RotateCcw className="h-5 w-5" />
          Play Another Set
        </button>
      )}

      <div className={`${allowReplay ? "mt-3" : "mt-7"} grid w-full grid-cols-2 gap-3`}>
        <button
          type="button"
          onClick={onReview}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-white/[0.06] px-4 py-3.5 text-sm font-bold text-white ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]"
        >
          <ListChecks className="h-4 w-4" />
          Review Missed{missedCount > 0 ? ` (${missedCount})` : ""}
        </button>
        <button
          type="button"
          onClick={() => setShareOpen(true)}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-white/[0.06] px-4 py-3.5 text-sm font-bold text-white ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]"
        >
          <Share2 className="h-4 w-4" />
          Share Score
        </button>
      </div>

      <FaustWaitlist />

      {shareOpen && (
        <ShareModal totalScore={totalScore} accuracy={accuracy} onClose={() => setShareOpen(false)} />
      )}
    </div>
  );
}

/** Custom in-game share modal. LinkedIn (primary) → X (secondary) → copy link
 *  → optional "more options" using the device's native share sheet. Never
 *  requests any platform account access — LinkedIn/X links just open their
 *  public share-compose windows, same as any "share" button on the web. */
function ShareModal({
  totalScore,
  accuracy,
  onClose,
}: {
  totalScore: number;
  accuracy: number;
  onClose: () => void;
}) {
  const [toast, setToast] = useState<string | null>(null);

  const flashToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleLinkedIn = async () => {
    const caption = buildLinkedInCaption(totalScore, accuracy);
    try {
      await navigator.clipboard.writeText(caption);
    } catch {
      // Clipboard unavailable — still open the share window below.
    }
    flashToast("Caption copied — paste it into your LinkedIn post.");
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(GAME_URL)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=600");
  };

  const handleX = () => {
    const text = buildXText(totalScore, accuracy);
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(GAME_URL)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=600");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(GAME_URL);
      flashToast("Link copied.");
    } catch {
      // Clipboard unavailable — nothing more we can do here.
    }
  };

  const handleMoreOptions = async () => {
    try {
      await navigator.share({ title: "Spot the Scam", text: buildXText(totalScore, accuracy), url: GAME_URL });
    } catch {
      // User dismissed the native share sheet — no-op.
    }
  };

  const supportsNativeShare = typeof navigator !== "undefined" && !!navigator.share;

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Share your score"
      onClick={onClose}
    >
      <div
        className={`${styles.screenIn} relative w-full max-w-md rounded-3xl border border-white/10 bg-[#241246] p-6`}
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

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Share your score</p>
        <p className="mt-2 text-4xl font-extrabold text-white">{totalScore.toLocaleString()}</p>
        <p className="mt-0.5 text-sm text-violet-200/70">{accuracy}% accuracy</p>

        <div className="mt-6 flex flex-col gap-2.5">
          {/* LinkedIn — primary, most prominent */}
          <button
            type="button"
            onClick={handleLinkedIn}
            className="flex w-full items-center gap-3 rounded-2xl bg-[#0A66C2] px-4 py-4 text-left text-[15px] font-bold text-white transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-sm font-black">
              in
            </span>
            <span className="flex-1">Share on LinkedIn</span>
            <ExternalLink className="h-4 w-4 shrink-0 opacity-70" />
          </button>

          {/* X — secondary */}
          <button
            type="button"
            onClick={handleX}
            className="flex w-full items-center gap-3 rounded-2xl bg-white/[0.08] px-4 py-3.5 text-left text-sm font-bold text-white ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-black">
              𝕏
            </span>
            <span className="flex-1">Share on X</span>
            <ExternalLink className="h-4 w-4 shrink-0 opacity-60" />
          </button>

          {/* Copy game link */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex w-full items-center gap-3 rounded-2xl bg-white/[0.05] px-4 py-3.5 text-left text-sm font-semibold text-white/85 ring-1 ring-white/10 transition-colors hover:bg-white/[0.08]"
          >
            <Link2 className="h-4 w-4 shrink-0 text-violet-200/70" />
            <span className="flex-1">Copy game link</span>
          </button>

          {/* More options — optional, native share sheet when supported */}
          {supportsNativeShare && (
            <button
              type="button"
              onClick={handleMoreOptions}
              className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-violet-200/55 transition-colors hover:text-violet-100"
            >
              <Share2 className="h-3.5 w-3.5" />
              More options
            </button>
          )}
        </div>

        {toast && (
          <p className={`${styles.pop} mt-4 rounded-xl bg-[#A3E635]/15 px-3.5 py-2.5 text-center text-xs font-semibold text-[#bef264]`}>
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}

/** Subtle, inline (non-modal) FAUST early-access waitlist. Deliberately
 *  understated — smaller text and muted colors — so it stays secondary to the
 *  results and replay actions above. Posts to /api/waitlist, which stores
 *  only a normalized email + timestamp + source (no other frontend change). */
function FaustWaitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const canSubmit = /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || status === "loading") return;
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        setMessage(data.message || "You're on the list — we'll be in touch.");
        setStatus("done");
      } else {
        setMessage(data?.message || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="mt-10 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left">
      <p className="text-sm font-semibold text-violet-100/80">
        Wish you had smart protection on your phone and laptop?
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-violet-200/55">
        FAUST helps detect scams across your messages, emails, and conversations before they can trick you.
      </p>

      {status === "done" ? (
        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#A3E635]">
          <Check className="h-3.5 w-3.5 shrink-0" />
          {message}
        </p>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              autoComplete="email"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#22D3EE]/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!canSubmit || status === "loading"}
              className="shrink-0 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors enabled:hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {status === "loading" ? "Joining…" : "Join Waitlist"}
            </button>
          </form>
          {status === "error" && (
            <p className="mt-2 text-xs font-semibold text-[#fda4af]">{message}</p>
          )}
        </>
      )}

      <p className="mt-2.5 text-[11px] text-violet-200/35">
        No spam. We&apos;ll only contact you about FAUST early access.
      </p>
    </div>
  );
}

/** Missed-clues review: what was missed, why, one per mini-game step. */
function MissedReview({ missed, onBack }: { missed: MissedEntry[]; onBack: () => void }) {
  return (
    <div className={`${styles.screenIn} flex w-full flex-col`}>
      <button
        type="button"
        onClick={onBack}
        className="mb-5 flex items-center gap-1.5 self-start text-sm font-semibold text-violet-200/70 transition-colors hover:text-white"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to results
      </button>

      <h1 className="text-2xl font-black text-white">Missed Clues</h1>

      {missed.length === 0 ? (
        <p className="mt-4 text-sm leading-relaxed text-violet-100/70">
          Perfect run — you caught every scam this set. Nothing to review!
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {missed.map((m, i) => {
            const { label, message, explain } = describeStep(m.step);
            return (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FB7185]">
                  Round {m.displayRound} · {label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/90">{message}</p>
                <p className="mt-2 text-xs leading-relaxed text-violet-200/60">{explain}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Full-screen premium-arcade backdrop. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-[#1b0b3a] px-5 py-12">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.45),transparent_55%),radial-gradient(circle_at_bottom,rgba(34,211,238,0.18),transparent_50%)]" />
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
