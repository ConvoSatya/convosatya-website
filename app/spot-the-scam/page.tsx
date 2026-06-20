import type { Metadata } from "next";
import Round from "./Round";

// Standalone growth experiment — intentionally renders WITHOUT the site Navbar
// or Footer to keep the game immersive and fully isolated from existing flows.
//
// Flow: premium Landing title card → tap Play → Round 1 chains all 5 mini-games
// → interim screen. Rank + shareable score card are the next step.
export const metadata: Metadata = {
  title: "Spot The Scam | ConvoSatya",
  description:
    "A fast scam-detection arcade. Tap the red flag before the clock runs out.",
  openGraph: {
    title: "Spot The Scam",
    description: "Tap the red flag before the clock runs out.",
    type: "website",
  },
};

export default function SpotTheScamPage() {
  return <Round />;
}
