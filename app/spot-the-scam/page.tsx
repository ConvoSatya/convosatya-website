import type { Metadata } from "next";
import Round from "./Round";

// Standalone growth experiment — intentionally renders WITHOUT the site Navbar
// or Footer to keep the game immersive and fully isolated from existing flows.
//
// NOTE: Round 1 currently chains 2 of 5 mini-games (Tap the Red Flag → Safe or
// Scam), then shows an interim screen. Games 3–5 + rank/share are next.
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
