import type { Metadata } from "next";
import Round from "./Round";
import type { AgeGroup, PlayerCountry } from "./types";

// Standalone growth experiment — intentionally renders WITHOUT the site Navbar
// or Footer to keep the game immersive and fully isolated from existing flows.
//
// Flow: premium Landing title card → tap Play → Round 1 chains all 5 mini-games
// → interim screen. Rank + shareable score card are the next step.
const SOCIAL_TITLE = "Spot the Scam - Can you beat the scammers?";
const SOCIAL_DESCRIPTION =
  "Test how well you can recognize realistic scams. Free, no sign-up, and takes about two minutes.";
const GAME_URL = "https://www.convosatya.com/spot-the-scam";
// No dedicated 1200x630 social-preview image exists yet — the brand icon is
// used as a clean stand-in until one is designed.
const SOCIAL_IMAGE = "https://www.convosatya.com/ConvoSatya.png";

export const metadata: Metadata = {
  title: SOCIAL_TITLE,
  description: SOCIAL_DESCRIPTION,
  openGraph: {
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    url: GAME_URL,
    siteName: "ConvoSatya",
    type: "website",
    images: [{ url: SOCIAL_IMAGE, width: 1024, height: 1024, alt: "Spot the Scam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

const VALID_COUNTRIES: readonly PlayerCountry[] = ["US", "IN", "BD"];
const VALID_AGE_GROUPS: readonly AgeGroup[] = ["under-18", "18-24", "25-39", "40-59", "60-plus"];

function parseCountry(raw: string | string[] | undefined): PlayerCountry | undefined {
  if (typeof raw !== "string") return undefined;
  const upper = raw.toUpperCase();
  return (VALID_COUNTRIES as string[]).includes(upper) ? (upper as PlayerCountry) : undefined;
}

function parseAgeGroup(raw: string | string[] | undefined): AgeGroup | undefined {
  if (typeof raw !== "string") return undefined;
  return (VALID_AGE_GROUPS as string[]).includes(raw) ? (raw as AgeGroup) : undefined;
}

// Query params are read only for local testing, e.g.
// /spot-the-scam?country=US&age=under-18 — invalid/missing values just fall
// through to the normal landing-screen flow and default content.
export default async function SpotTheScamPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const initialCountry = parseCountry(sp.country);
  const initialAgeGroup = parseAgeGroup(sp.age);

  return <Round initialCountry={initialCountry} initialAgeGroup={initialAgeGroup} />;
}
