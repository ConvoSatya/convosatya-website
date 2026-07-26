// Type definitions for the "Mini Scam Detective" growth experiment.
// V1 is 100% client-side and static — no backend, no API, no persistence.
//
// Mental model: the player is a detective working CASES. Each case is a
// conversation they investigate, find clues in (evidence), then rule on (verdict).

/** Scam playbook patterns the player collects as "evidence" and FAUST confirms. */
export type FaustPattern =
  | "urgency"
  | "trust building"
  | "authority abuse"
  | "money request"
  | "secrecy"
  | "too good to be true"
  | "unusual payment"
  | "emotional manipulation";

/** The three rulings a detective can make on a case. */
export type Verdict = "safe" | "suspicious" | "scam";

/** Who sent a message in the investigated conversation. */
export type Sender = "them" | "you";

/** A single message in a case conversation. Players tap messages to collect
 *  evidence; only `isRedFlag` messages carry a clue. */
export interface CaseMessage {
  id: string;
  sender: Sender;
  text: string;
  /** True if this message contains a clue worth collecting. */
  isRedFlag: boolean;
  /** The pattern revealed when a red-flag message is tapped. */
  evidence?: FaustPattern;
}

/** A full investigable case — a conversation plus its ground truth. */
export interface Case {
  id: string;
  /** Display number, e.g. 1 → "Case #001". */
  number: number;
  /** Evocative case name, e.g. "The Lunch Invitation". */
  title: string;
  /** The scam topic this case is drawn from (for variety/tracking). */
  topic: string;
  /** A one-line hook shown while briefing the case. */
  hook: string;
  messages: CaseMessage[];
  /** The correct ruling. */
  verdict: Verdict;
  /** Short "what really happened" explanation shown at Case Closed. */
  debrief: string;
}

/** Per-message phases inside a single case. */
export type CasePhase = "investigate" | "find-clue" | "verdict";

/** Top-level screens in the game flow. There is no landing page — the game
 *  cold-opens directly into the first case. */
export type GameScreen = "case" | "case-closed" | "report";

/** Record of how the player resolved one case, used for the final report. */
export interface CaseRecord {
  caseId: string;
  chosenVerdict: Verdict;
  /** True if chosenVerdict matched the case's true verdict (case solved). */
  solved: boolean;
  /** How many red-flag messages the player tapped. */
  evidenceFound: number;
  /** Total red-flag messages available in the case. */
  evidenceTotal: number;
}

/** A rank/identity tier mapped to cases solved (0–5). */
export interface Rank {
  score: number;
  /** Identity title, e.g. "Master Detective". */
  title: string;
  /** Flavor message shown on the Case File Summary. */
  message: string;
}

// ── Player profile (landing selectors) ──────────────────────────────────────
// Collected once on the landing screen, before the round begins. Country +
// age together steer which dataset the round pulls from (see
// data/content-registry.ts). Country auto-detects the visitor's location
// (falling back to "US"), with a horizontal 3-button selector to override it;
// age group uses the dropdown. Both are also overridable via the ?country=
// and ?age= query params for testing.

/** Age bracket, used to steer which scams surface for this player. */
export type AgeGroup = "under-18" | "18-24" | "25-39" | "40-59" | "60-plus";

/** Countries with (or planned for) dedicated content. "US", "IN", and "BD"
 *  have authored datasets; add more here as they're built. */
export type PlayerCountry = "US" | "IN" | "BD";

export interface PlayerProfile {
  country: PlayerCountry;
  ageGroup: AgeGroup;
}

// ── Arcade round model (the new direction) ──────────────────────────────────
// A "Round" is one loop of 5 mini-games. Each mini-game is a self-contained
// component that reports a result up to the Round orchestrator.

/** What a single mini-game reports back when the player finishes it. */
export interface GameResult {
  /** Did the player answer correctly? */
  correct: boolean;
  /** Points earned this game (already includes the streak multiplier). */
  points: number;
}

/** Props every mini-game receives from the Round orchestrator. */
export interface GameProps {
  /** Current streak going into this game, used for the score multiplier. */
  streak: number;
  /** Called once when the player has resolved the game and tapped Continue. */
  onComplete: (result: GameResult) => void;
}

// ── Mini-game content (data-driven) ─────────────────────────────────────────
// Each mini-game renders from a content object instead of hardcoded data, so a
// round can feed it any scenario. One content shape per mechanic.

/** "Tap the Red Flag": a message split into segments; `flag` marks the clue. */
export interface TapFlagContent {
  sender: string;
  segments: { text: string; flag?: boolean }[];
  explain: string;
}

/** "Safe or Scam": one message to snap-judge. */
export interface SafeScamContent {
  sender: string;
  text: string;
  isScam: boolean;
  explain: string;
}

/** "What Happens Next": a conversation + options to predict the next move. */
export interface PredictOption {
  id: string;
  text: string;
  correct?: boolean;
}
export interface WhatNextContent {
  sender: string;
  lines: string[];
  options: PredictOption[];
  explain: string;
}

/** "Lightning Round": one-line scenarios judged under one shared clock. */
export interface LightningScenario {
  id: string;
  text: string;
  isScam: boolean;
}
export interface LightningContent {
  scenarios: LightningScenario[];
}

/** "Name That Scam": classify the message into the right category. */
export interface NameScamOption {
  id: string;
  label: string;
  correct?: boolean;
}
export interface NameScamContent {
  sender: string;
  text: string;
  options: NameScamOption[];
  explain: string;
}

/** One playable step in a round: a mini-game tagged with its content. The
 *  orchestrator renders the matching component by `kind`. */
export type GameStep =
  | { kind: "tap-flag"; content: TapFlagContent }
  | { kind: "safe-scam"; content: SafeScamContent }
  | { kind: "what-next"; content: WhatNextContent }
  | { kind: "lightning"; content: LightningContent }
  | { kind: "name-scam"; content: NameScamContent };
