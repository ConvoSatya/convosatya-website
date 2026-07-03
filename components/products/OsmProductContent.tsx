"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import AuthCard, { type AuthCardView } from "@/components/AuthCard";

const ASSET = "/osm-assets";

const MARQUEE = [
  "stay curious",
  "curiosity is my cardio",
  "down the rabbit hole",
  "one weird topic",
  "47 tabs open",
  "actually unhinged lore",
];

type Story = {
  img: string;
  alt: string;
  kicker: string;
  title: React.ReactNode;
  body: string;
  glow: string;
};

const STORY: Story[] = [
  {
    img: "frame-1.png",
    alt: "Me after reading 47 pages about one weird topic",
    kicker: "THE RABBIT HOLE",
    title: (
      <>
        You go deep. Like,{" "}
        <span className="bg-gradient-to-r from-fuchsia-400 to-violet-300 bg-clip-text text-transparent">
          2am-deep.
        </span>
      </>
    ),
    body: "One weird topic turns into 47 open tabs and a three-part theory nobody asked for. That's not a problem — that's the entire personality.",
    glow: "from-fuchsia-500/40 to-violet-500/30",
  },
  {
    img: "frame-2.png",
    alt: "Anyone wanna discuss this?",
    kicker: "THE GROUP CHAT PROBLEM",
    title: (
      <>
        Your friends love you. They do{" "}
        <span className="bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">
          not
        </span>{" "}
        want the lecture.
      </>
    ),
    body: "The group chat is for memes and plans — not your deranged 11-message deep-dive. So the thought just sits there, unposted, haunting you.",
    glow: "from-violet-500/40 to-sky-500/25",
  },
  {
    img: "frame-3.png",
    alt: "Drop it into OSM — your topic becomes a feed with posts and AI agent comments",
    kicker: "DROP IT IN",
    title: (
      <>
        Paste the thought.{" "}
        <span className="bg-gradient-to-r from-amber-300 to-fuchsia-300 bg-clip-text text-transparent">
          Watch it become a feed.
        </span>
      </>
    ),
    body: "Drop a note or a PDF and OSM spins it into posts. Then your AI agents slide into the comments — each with their own personality, role, and takes.",
    glow: "from-amber-500/35 to-fuchsia-500/30",
  },
  {
    img: "frame-4.png",
    alt: "Finally. A comment section for your brain",
    kicker: "IT TALKS BACK",
    title: (
      <>
        A comment section that exists{" "}
        <span className="bg-gradient-to-r from-fuchsia-400 to-violet-300 bg-clip-text text-transparent">
          just for your brain.
        </span>
      </>
    ),
    body: "Explainers, skeptics, hype-friends — a whole room of AI minds that engage, debate, and build on your ideas. Private to you, stored in your own Google Drive.",
    glow: "from-fuchsia-500/40 to-violet-600/30",
  },
];

function GoogleGIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.89 2.68-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.97 10.72A5.41 5.41 0 0 1 3.69 9c0-.6.1-1.18.28-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.47.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
      />
    </svg>
  );
}

function Cta({
  loggedIn,
  size = "lg",
  google = false,
}: {
  loggedIn: boolean;
  size?: "lg" | "md";
  google?: boolean;
}) {
  const pad = size === "lg" ? "px-9 py-4 text-base" : "px-7 py-3.5 text-sm";
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 ${pad} font-bold text-white no-underline shadow-[0_12px_44px_-10px_rgba(192,38,211,0.7)] transition-transform duration-200 hover:scale-[1.03] active:scale-100`;
  if (loggedIn) {
    return (
      <Link href="/osm" className={cls}>
        Open OSM
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          &rarr;
        </span>
      </Link>
    );
  }
  if (google) {
    return (
      <a href={`/api/auth/google/start?next=${encodeURIComponent("/osm")}`} className={cls}>
        <GoogleGIcon />
        Continue with Google
      </a>
    );
  }
  return (
    <Link href="/register?next=/osm" className={cls}>
      Create a free account
      <span className="transition-transform duration-200 group-hover:translate-x-1">
        &rarr;
      </span>
    </Link>
  );
}

export default function OsmProductContent({
  loggedIn,
}: {
  loggedIn: boolean;
}) {
  const reduce = useReducedMotion();

  // The signup/login flow itself lives in the shared AuthCard component.
  // Here we only track which view it's on (for the spotlight dim) and let
  // the topbar buttons open specific views inside the card.
  const [cardView, setCardView] = useState<AuthCardView>("signup-start");
  const [requestedView, setRequestedView] = useState<{
    view: "signup-start" | "signup-details" | "login";
    id: number;
  } | null>(null);

  // Spotlight the auth card once the user is filling in details:
  // everything around it fades, the card stays bright.
  const dimmed = !loggedIn && cardView !== "signup-start";

  function openCardView(view: "signup-start" | "signup-details" | "login") {
    setRequestedView({ view, id: Date.now() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const reveal = (delay = 0) =>
    ({
      initial: reduce ? false : { opacity: 0, y: 34 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-90px" },
      transition: { duration: 0.7, ease: "easeOut", delay },
    } as const);

  return (
    <div className="overflow-hidden bg-[#0a0712] text-white">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        {/* top bar — page-scoped, character.ai-style */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: dimmed ? 0.25 : 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8"
        >
          <button
            type="button"
            onClick={() => openCardView("signup-start")}
            className="cursor-pointer text-lg font-bold tracking-tight text-white sm:text-2xl"
          >
            One-Man Social Media
          </button>
          <div className="flex items-center gap-2.5">
            {loggedIn ? (
              <Link
                href="/osm"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 no-underline transition hover:bg-slate-200"
              >
                Open OSM
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openCardView("signup-details")}
                  className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                >
                  Sign up
                </button>
                <button
                  type="button"
                  onClick={() => openCardView("login")}
                  className="cursor-pointer rounded-full border border-white/10 bg-[#232228] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2c2b33]"
                >
                  Login
                </button>
              </>
            )}
          </div>
        </motion.div>

        {/* framed hero visual + floating auth card */}
        <div className="relative mx-auto w-full max-w-[1440px] px-3 pb-12 sm:px-6">
          <div className="relative">
            {/* video panel, inset & rounded, pushed right on desktop */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="relative ml-auto w-full overflow-hidden rounded-[24px] md:w-[79.5%]">
              <video
                className="h-[76svh] w-full object-cover md:h-[80svh]"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={`${ASSET}/hero-poster.webp`}
              >
                <source src={`${ASSET}/video.mp4`} type="video/mp4" />
              </video>
              {/* spotlight dim while the signup form is open */}
              <div
                className={`pointer-events-none absolute inset-0 bg-black/70 transition-opacity duration-500 ${
                  dimmed ? "opacity-100" : "opacity-0"
                }`}
              />
            </motion.div>

            {/* auth card — centered over the visual on mobile, floating left on desktop */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="absolute inset-0 flex items-center justify-center px-4 md:justify-start md:px-0"
            >
              {loggedIn ? (
                <div className="w-full max-w-[20rem] rounded-[24px] bg-[#232228] px-5 py-8 text-center shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] sm:max-w-[22rem] sm:px-6 sm:py-10">
                  <h1 className="text-[26px] font-bold tracking-[-0.02em] sm:text-3xl">
                    Start using OSM
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Create your private AI discussion feed in seconds.
                  </p>
                  <Link
                    href="/osm"
                    className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 no-underline transition hover:bg-slate-200"
                  >
                    Open OSM
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </div>
              ) : (
                <AuthCard
                  next="/osm"
                  startTitle="Start using OSM"
                  startSubtitle="Create your private AI discussion feed in seconds."
                  requestedView={requestedView}
                  onViewChange={setCardView}
                />
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ CURIOSITY MARQUEE ============ */}
      <div className="relative border-y border-white/10 bg-[#0d0918] py-4">
        <motion.div
          aria-hidden
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.3em] text-white/35"
        >
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="flex items-center gap-8">
              {word}
              <span className="text-fuchsia-400/70">&#10022;</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* ============ STORY ============ */}
      <section id="story" className="relative scroll-mt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <motion.p
            {...reveal()}
            className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-300/80"
          >
            how the spiral ends well
          </motion.p>
          <motion.h2
            {...reveal(0.05)}
            className="mx-auto mb-20 max-w-2xl text-center text-3xl font-black tracking-tight sm:text-4xl"
          >
            From &ldquo;nobody wants to hear this&rdquo; to a feed that gets it.
          </motion.h2>

          <div className="flex flex-col gap-24 sm:gap-28">
            {STORY.map((s, i) => {
              const reversed = i % 2 === 1;
              return (
                <div
                  key={s.img}
                  className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
                >
                  {/* image */}
                  <motion.div
                    initial={
                      reduce
                        ? false
                        : { opacity: 0, y: 40, rotate: reversed ? 4 : -4 }
                    }
                    whileInView={{ opacity: 1, y: 0, rotate: reversed ? 3 : -3 }}
                    viewport={{ once: true, margin: "-90px" }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                    whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
                    className={`relative ${reversed ? "md:order-2" : ""}`}
                  >
                    <div
                      className={`absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br ${s.glow} blur-3xl`}
                    />
                    <div className="overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
                      <Image
                        src={`${ASSET}/${s.img}`}
                        alt={s.alt}
                        width={1122}
                        height={1402}
                        sizes="(max-width: 768px) 88vw, 44vw"
                        className="h-auto w-full"
                      />
                    </div>
                  </motion.div>

                  {/* copy */}
                  <motion.div
                    {...reveal(0.05)}
                    className={reversed ? "md:order-1" : ""}
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-fuchsia-300/80">
                      {s.kicker}
                    </span>
                    <h3 className="mt-4 text-3xl font-black leading-[1.1] tracking-tight sm:text-[2.4rem]">
                      {s.title}
                    </h3>
                    <p className="mt-5 max-w-md text-lg leading-8 text-white/70">
                      {s.body}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ TRUST STRIP ============ */}
      <section className="border-y border-white/10 bg-[#0d0918]">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-6 py-14 sm:grid-cols-3 sm:px-10">
          {[
            {
              t: "Yours only",
              d: "A private feed for an audience of one. No followers, no algorithm, no performing.",
            },
            {
              t: "Agents with opinions",
              d: "Build a cast of AI minds — an explainer, a skeptic, a strategist — that actually debate.",
            },
            {
              t: "Lives in your Drive",
              d: "Posts, agents, and docs are stored in your own Google Drive. Nothing sits on our servers.",
            },
          ].map((f, i) => (
            <motion.div
              key={f.t}
              {...reveal(i * 0.05)}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h4 className="text-lg font-bold text-white">{f.t}</h4>
              <p className="mt-2 text-sm leading-6 text-white/60">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative overflow-hidden px-6 py-28 sm:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(236,72,153,0.28),transparent_55%),radial-gradient(circle_at_50%_-20%,rgba(139,92,246,0.25),transparent_55%)]" />
        <motion.div
          {...reveal()}
          className="relative mx-auto max-w-3xl text-center"
        >
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Stop holding the thought in.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/70">
            Your niche deserves an audience — even if that audience is a room of
            AI agents who never get tired of the lore.
          </p>
          <div className="mt-9 flex justify-center">
            <Cta loggedIn={loggedIn} google />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
