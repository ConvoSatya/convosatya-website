import type { AgeGroup, PlayerCountry } from "../types";
import type { RoundDef } from "./rounds";
import { ROUNDS as DEFAULT_ROUNDS } from "./rounds";
import { ROUNDS as US_UNDER_18_ROUNDS } from "./us/under-18";
import { ROUNDS as US_18_24_ROUNDS } from "./us/18-24";
import { ROUNDS as US_25_39_ROUNDS } from "./us/25-39";
import { ROUNDS as US_40_59_ROUNDS } from "./us/40-59";
import { ROUNDS as US_60_PLUS_ROUNDS } from "./us/60-plus";
import { ROUNDS as IN_UNDER_18_ROUNDS } from "./in/under-18";
import { ROUNDS as IN_18_24_ROUNDS } from "./in/18-24";
import { ROUNDS as IN_25_39_ROUNDS } from "./in/25-39";
import { ROUNDS as IN_40_59_ROUNDS } from "./in/40-59";
import { ROUNDS as IN_60_PLUS_ROUNDS } from "./in/60-plus";
import { ROUNDS as BD_UNDER_18_ROUNDS } from "./bd/under-18";
import { ROUNDS as BD_18_24_ROUNDS } from "./bd/18-24";
import { ROUNDS as BD_25_39_ROUNDS } from "./bd/25-39";
import { ROUNDS as BD_40_59_ROUNDS } from "./bd/40-59";
import { ROUNDS as BD_60_PLUS_ROUNDS } from "./bd/60-plus";

/** A resolved content pool: its rounds, plus an optional cap on how many
 *  SESSION_SIZE-round "sets" it offers before the challenge ends for good
 *  (instead of rotating indefinitely). Undefined = rotate forever (today's
 *  default behavior for the fallback pool and any pool without a cap). */
interface ContentPool {
  rounds: RoundDef[];
  maxSets?: number;
}

// Maps country -> age group -> its dedicated round content. Add a new entry
// here whenever a new country/age dataset is authored (e.g. a future
// data/us/18-24.ts or data/in/under-18.ts); anything not listed falls back to
// the default ROUNDS in ./rounds.ts (which has no maxSets — it rotates
// indefinitely, unchanged from before).
const REGISTRY: Partial<Record<PlayerCountry, Partial<Record<AgeGroup, ContentPool>>>> = {
  US: {
    // 6 rounds = exactly 2 sets of 3 (Set A: rounds 1-3, Set B: rounds 4-6).
    // maxSets caps replay at those 2 sets — after Set B, the challenge ends
    // instead of rotating back to Set A.
    "under-18": { rounds: US_UNDER_18_ROUNDS, maxSets: 2 },
    // One authored set (3 rounds) each — no maxSets, so "Play Another Set"
    // just replays the same 3 rounds, same honest fallback as under-18 had
    // before its Set B was authored.
    "18-24": { rounds: US_18_24_ROUNDS },
    "25-39": { rounds: US_25_39_ROUNDS },
    "40-59": { rounds: US_40_59_ROUNDS },
    "60-plus": { rounds: US_60_PLUS_ROUNDS },
  },
  IN: {
    "under-18": { rounds: IN_UNDER_18_ROUNDS },
    "18-24": { rounds: IN_18_24_ROUNDS },
    "25-39": { rounds: IN_25_39_ROUNDS },
    "40-59": { rounds: IN_40_59_ROUNDS },
    "60-plus": { rounds: IN_60_PLUS_ROUNDS },
  },
  BD: {
    "under-18": { rounds: BD_UNDER_18_ROUNDS },
    "18-24": { rounds: BD_18_24_ROUNDS },
    "25-39": { rounds: BD_25_39_ROUNDS },
    "40-59": { rounds: BD_40_59_ROUNDS },
    "60-plus": { rounds: BD_60_PLUS_ROUNDS },
  },
};

/**
 * Resolves the round content pool for a given country + age group, falling
 * back to the default ROUNDS (no maxSets) when either is missing or has no
 * dedicated dataset yet.
 */
export function getRoundsFor(country: PlayerCountry | undefined, ageGroup: AgeGroup | undefined): ContentPool {
  if (!country || !ageGroup) return { rounds: DEFAULT_ROUNDS };
  return REGISTRY[country]?.[ageGroup] ?? { rounds: DEFAULT_ROUNDS };
}
