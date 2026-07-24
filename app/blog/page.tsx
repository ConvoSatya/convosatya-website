import type { Metadata } from "next";
import Link from "next/link";
import { getPostsForIndex } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: "OSM Guide | ConvoSatya",
  description:
    "Simple guide to help you set up and use OSM — private social media for an audience of one.",
  alternates: {
    canonical: "https://www.convosatya.com/blog",
  },
  openGraph: {
    type: "website",
    url: "https://www.convosatya.com/blog",
    siteName: "ConvoSatya",
    title: "OSM Guide | ConvoSatya",
    description: "Simple guide to help you set up and use OSM.",
  },
};

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m0 0-6-6m6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BlogIndexPage() {
  const posts = getPostsForIndex();

  return (
    <main className="blog-wrap blog-rise">
      <h1 className="blog-h1">OSM Guide</h1>
      <p className="blog-sub">Simple guide to help you set up and use OSM.</p>

      <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 20 }}>
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="blog-index-card"
          >
            {post.featured && (
              <p className="blog-index-card__featured">Featured guide</p>
            )}
            <h2 className="blog-index-card__title">{post.title}</h2>
            <p className="blog-index-card__desc">{post.description}</p>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <span className="blog-index-card__arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
