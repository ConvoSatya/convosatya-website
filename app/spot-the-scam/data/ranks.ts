import type { Rank } from "../types";

// Cases solved (0–5) → detective identity. The arc is the point: the player
// doesn't just earn a score, they *become* something — Observer → Master
// Detective. Index === score.
export const RANKS: Rank[] = [
  {
    score: 0,
    title: "Scammer's Mark",
    message: "Every clue slipped past you. The good news: this is exactly why FAUST exists.",
  },
  {
    score: 1,
    title: "Observer",
    message: "You're starting to notice when something feels off. Keep watching — the patterns repeat.",
  },
  {
    score: 2,
    title: "Investigator",
    message: "You're reading between the lines now. The subtle cases are where it gets dangerous.",
  },
  {
    score: 3,
    title: "Detective",
    message: "Sharp instincts. You solved more cases than most people ever do.",
  },
  {
    score: 4,
    title: "Senior Detective",
    message: "You caught patterns that fool the majority. One case slipped by — they always do.",
  },
  {
    score: 5,
    title: "Master Detective",
    message: "Flawless. Every case closed. You think like FAUST — but FAUST never blinks and watches every turn.",
  },
];

export function getRank(score: number): Rank {
  const clamped = Math.max(0, Math.min(RANKS.length - 1, score));
  return RANKS[clamped];
}
