import type { Metadata } from "next";
import { getPost } from "@/lib/blog/posts";
import { Breadcrumb } from "@/components/blog/Breadcrumb";
import { Badge, BadgeRow } from "@/components/blog/Badge";
import { StepSection } from "@/components/blog/StepSection";

const AI_STUDIO_URL = "https://aistudio.google.com/app/apikey";
const OSM_URL = "https://www.convosatya.com/products/osm";
const VIDEO_URL = "https://youtu.be/JdKcFCLotZY";
const ARTICLE_URL = "https://www.convosatya.com/blog/create-gemini-api-key";

const post = getPost("create-gemini-api-key")!;

export const metadata: Metadata = {
  title: "How to Create a Free Gemini API Key for OSM | ConvoSatya",
  description:
    "A simple step-by-step guide to creating a free Gemini API key and connecting it to OSM. No coding required.",
  alternates: {
    canonical: ARTICLE_URL,
  },
  openGraph: {
    type: "article",
    url: ARTICLE_URL,
    siteName: "ConvoSatya",
    title: "How to Create a Free Gemini API Key for OSM",
    description:
      "A simple step-by-step guide to creating a free Gemini API key and connecting it to OSM. No coding required.",
    publishedTime: post.date,
    authors: ["ConvoSatya"],
  },
};

function ExternalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WarnIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m20 6-11 11-5-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

// HowTo structured data — helps search engines show this as a step-by-step guide.
const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Create a Free Gemini API Key for OSM",
  description:
    "Create a Gemini API key and connect it to OSM in three quick steps. No coding required.",
  totalTime: "PT2M",
  supply: [{ "@type": "HowToSupply", name: "A Google account" }],
  tool: [{ "@type": "HowToTool", name: "Google AI Studio" }],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Open Google AI Studio",
      text: "Open Google AI Studio and sign in with your Google account.",
      url: AI_STUDIO_URL,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Create and copy your API key",
      text: "Open API Keys. Select Create API key if a key is not already available, then copy the generated key.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Add the key to OSM",
      text: "Return to OSM, select Google Gemini and paste your API key.",
    },
  ],
};

export default function CreateGeminiApiKeyPage() {
  return (
    <main className="blog-wrap blog-wrap--narrow blog-rise">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />

      <Breadcrumb
        items={[
          { label: "OSM", href: "/products/osm" },
          { label: "Guide", href: "/blog" },
          { label: "Gemini API Key" },
        ]}
      />

      <h1 className="blog-h1">How to Create a Free Gemini API Key for OSM</h1>
      <p className="blog-sub">It takes about two minutes. No coding required.</p>

      <div style={{ marginTop: 18 }}>
        <BadgeRow>
          <Badge dot>2 minutes</Badge>
          <Badge>No coding</Badge>
          <Badge accent>Free tier available</Badge>
        </BadgeRow>
      </div>

      <div style={{ marginTop: 26 }}>
        <StepSection number={1} title="Open Google AI Studio">
          <p>Open Google AI Studio and sign in with your Google account.</p>
          <div>
            <a
              className="blog-btn blog-btn--primary"
              href={AI_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Google AI Studio
              <ExternalIcon />
            </a>
          </div>
        </StepSection>

        <StepSection number={2} title="Create and copy your API key">
          <p>
            Open API Keys. Select Create API key if a key is not already
            available, then copy the generated key.
          </p>
          <p className="blog-inline-warn">
            <WarnIcon />
            <span>
              Keep your API key private. Treat it like a password and never share
              it publicly.
            </span>
          </p>
        </StepSection>

        <StepSection number={3} title="Add the key to OSM">
          <p>Return to OSM, select Google Gemini and paste your API key.</p>
          <p className="blog-note">
            Choose any model available to your account. For free API usage,{" "}
            <strong>Gemini 3 Flash</strong> is the recommended option.
          </p>
        </StepSection>
      </div>

      <div className="blog-success-sm" style={{ marginTop: 22 }}>
        <span className="blog-success-sm__icon" aria-hidden="true">
          <CheckIcon />
        </span>
        <p>
          <strong>You&apos;re ready.</strong> Your Gemini API key is now connected
          to OSM.
        </p>
      </div>

      {/* Prefer watching? — compact link-out card, no embedded player. */}
      <a
        className="blog-watch"
        href={VIDEO_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{ marginTop: 24 }}
      >
        <span className="blog-watch__play" aria-hidden="true">
          <PlayIcon />
        </span>
        <span className="blog-watch__text">
          <span className="blog-watch__title">Prefer watching?</span>
          <span className="blog-watch__sub">Watch the setup video.</span>
        </span>
        <span className="blog-btn blog-btn--secondary blog-watch__btn">
          Watch video
        </span>
      </a>

      <p className="blog-privacy-line">
        Gemini processes submitted content according to Google&apos;s terms. OSM
        also supports running AI locally through Ollama.
      </p>

      <div className="blog-cta-row" style={{ marginTop: 14 }}>
        <a className="blog-btn blog-btn--secondary" href={OSM_URL}>
          Back to OSM
        </a>
      </div>
    </main>
  );
}
