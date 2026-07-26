// Central list of OSM guide articles. The blog index is generated from this
// data, so adding a new guide is a matter of appending an entry here and
// creating its /blog/<slug>/page.tsx. Keep this file free of JSX — article
// bodies live in their own page components; this is metadata only.

export interface BlogPost {
  /** URL segment: /blog/<slug> */
  slug: string;
  /** Card + article title */
  title: string;
  /** One-line summary shown on the index card */
  description: string;
  /** e.g. "2 min read" */
  readTime: string;
  /** e.g. "Beginner" */
  level: string;
  /** Extra badges shown on the card, e.g. ["Free tier available"] */
  badges: string[];
  /** Featured guides render as the large card at the top of the index */
  featured?: boolean;
  /** ISO date, used for article structured data / OpenGraph */
  date: string;
}

export const posts: BlogPost[] = [
  {
    slug: "create-gemini-api-key",
    title: "How to Create a Free Gemini API Key for OSM",
    description:
      "Create a free Gemini API key in about two minutes. No coding required.",
    readTime: "2 min read",
    level: "Beginner",
    badges: ["Free tier available"],
    featured: true,
    date: "2026-07-23",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Featured guides first, then the rest — used by the index page. */
export function getPostsForIndex(): BlogPost[] {
  return [...posts].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
}
