"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import AuthCard, { type AuthCardView } from "@/components/AuthCard";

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
            {/* visual panel, inset & rounded, pushed right on desktop */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="relative ml-auto w-full overflow-hidden rounded-[24px] md:w-[79.5%]">
              <div className="relative h-[76svh] w-full overflow-hidden bg-[#110c1e] md:h-[80svh]">
                {/* warm gradient backdrop — ken-burns settle, then a very slow breathe */}
                <motion.div
                  animate={reduce ? undefined : { scale: [1, 1.025, 1] }}
                  transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                  className="absolute inset-0"
                >
                  <motion.div
                    initial={reduce ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src="/osm-assets/orange.jpg"
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 80vw"
                      className="object-cover"
                    />
                  </motion.div>
                </motion.div>

                {/* dark overlay: readable text, keeps the warmth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/10" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(10,7,18,0.5)_100%)]" />

                {/* slow drifting light sheen */}
                <motion.div
                  aria-hidden
                  animate={reduce ? undefined : { x: ["-18%", "18%", "-18%"], opacity: [0.12, 0.28, 0.12] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />

                {/* warm glow accents, breathing softly */}
                <motion.div
                  aria-hidden
                  animate={reduce ? undefined : { opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-24 left-[10%] h-80 w-80 rounded-full bg-orange-500/30 blur-3xl"
                />
                <motion.div
                  aria-hidden
                  animate={reduce ? undefined : { opacity: [0.4, 0.65, 0.4] }}
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                  className="absolute -right-16 top-[18%] h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"
                />
                <div
                  aria-hidden
                  className="absolute left-[35%] top-[55%] h-64 w-64 rounded-full bg-violet-500/15 blur-3xl"
                />

                {/* panel copy */}
                <div className="absolute inset-0 flex items-start justify-center px-6 pt-14 md:items-center md:pt-0">
                  <div className="max-w-xl text-center">
                    {/* word-by-word mask reveal */}
                    <h2 className="text-[2.6rem] font-black leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-[4.2rem]">
                      {["What’s", "on", "your", "mind?"].map((word, i) => (
                        <span
                          key={word}
                          className="mr-[0.26em] inline-block overflow-hidden pb-1 align-bottom last:mr-0"
                        >
                          <motion.span
                            initial={reduce ? false : { y: "115%" }}
                            animate={{ y: 0 }}
                            transition={{
                              duration: 0.85,
                              ease: [0.22, 1, 0.36, 1],
                              delay: 0.45 + i * 0.09,
                            }}
                            className="inline-block"
                          >
                            {word}
                          </motion.span>
                        </span>
                      ))}
                    </h2>

                    {/* typing-style indicator: a thought becoming a conversation */}
                    <motion.span
                      aria-hidden
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 1.15 }}
                      className="mt-7 flex items-center justify-center gap-2"
                    >
                      {[
                        "bg-gradient-to-tr from-orange-400 to-amber-300",
                        "bg-gradient-to-tr from-rose-400 to-pink-300",
                        "bg-gradient-to-tr from-violet-400 to-fuchsia-300",
                      ].map((tint, i) => (
                        <motion.span
                          key={tint}
                          animate={
                            reduce
                              ? undefined
                              : { y: [0, -5, 0], opacity: [0.45, 1, 0.45] }
                          }
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1.3 + i * 0.22,
                          }}
                          className={`h-2 w-2 rounded-full ${tint} shadow-[0_0_12px_rgba(251,146,60,0.35)]`}
                        />
                      ))}
                    </motion.span>

                    {/* second line: soft blur-to-sharp */}
                    <motion.p
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, y: 14, filter: "blur(6px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.4 }}
                      className="mt-6 text-lg font-medium tracking-wide text-white/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)] sm:text-xl"
                    >
                      Let it become a conversation.
                    </motion.p>
                  </div>
                </div>

                {/* glass edge: hairline ring + inner vignette */}
                <div className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0_0_110px_rgba(10,7,18,0.55)] ring-1 ring-inset ring-white/15" />
              </div>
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

      {/* ============ WHAT MAKES OSM DIFFERENT ============ */}
      <section className="relative border-t border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(139,92,246,0.1),transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-fuchsia-300/80">
              not another chatbot
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Your thoughts deserve more than one answer.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/65">
              Chatbots wait for questions.
              <br />
              Public social media waits for an audience.
              <br />
              OSM gives your thoughts a private place to become conversations.
            </p>
          </motion.div>

          {/* transformation: unspoken thought → private feed → perspectives */}
          <div className="relative mt-16">
            {/* soft glow behind the cards */}
            <div className="pointer-events-none absolute -inset-x-6 inset-y-[-2rem] bg-[radial-gradient(circle_at_20%_50%,rgba(236,72,153,0.12),transparent_50%),radial-gradient(circle_at_50%_50%,rgba(251,146,60,0.08),transparent_45%),radial-gradient(circle_at_80%_50%,rgba(139,92,246,0.14),transparent_50%)] blur-2xl" />

            <div className="relative grid items-stretch gap-5 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4">
              {/* card 1 — the unspoken thought */}
              <TransformCard reduce={reduce} delay={0.1} drift={-5}>
                <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/35">
                    unspoken thought
                  </p>
                  <p className="mt-4 text-[17px] leading-7 text-white/75">
                    &ldquo;Something I keep deleting&hellip;&rdquo;
                  </p>
                  <p className="mt-5 text-xs text-white/25 line-through">delete</p>
                </div>
              </TransformCard>

              <Arrow reduce={reduce} delay={0.3} />

              {/* card 2 — the private feed */}
              <TransformCard reduce={reduce} delay={0.35} drift={-8}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-300/70">
                    private feed
                  </p>
                  <p className="mt-4 text-[17px] leading-7 text-white/85">
                    Only you. No followers.
                  </p>
                  <span className="mt-5 inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/55">
                    Only you &#127769;
                  </span>
                </div>
              </TransformCard>

              <Arrow reduce={reduce} delay={0.55} />

              {/* card 3 — perspectives */}
              <TransformCard reduce={reduce} delay={0.6} drift={-6}>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300/80">
                    perspectives
                  </p>
                  <div className="mt-4 flex -space-x-2">
                    <span className="h-8 w-8 rounded-full border-2 border-[#0a0712] bg-gradient-to-tr from-rose-400 to-amber-300" />
                    <span className="h-8 w-8 rounded-full border-2 border-[#0a0712] bg-gradient-to-tr from-amber-400 to-orange-500" />
                    <span className="h-8 w-8 rounded-full border-2 border-[#0a0712] bg-gradient-to-tr from-violet-500 to-fuchsia-400" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-white/70">
                    comfort &middot; skeptic &middot; strategist
                  </p>
                </div>
              </TransformCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Card in the transformation row: calm reveal, then a barely-there drift. */
function TransformCard({
  children,
  delay,
  drift,
  reduce,
}: {
  children: React.ReactNode;
  delay: number;
  drift: number;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className="h-full"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, drift, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay }}
        className="h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Arrow({ reduce, delay }: { reduce: boolean | null; delay: number }) {
  return (
    <motion.div
      aria-hidden
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className="hidden items-center justify-center md:flex"
    >
      <span className="bg-gradient-to-r from-fuchsia-400 to-amber-300 bg-clip-text text-2xl font-black text-transparent">
        &rarr;
      </span>
    </motion.div>
  );
}
