"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import AuthCard, { type AuthCardView } from "@/components/AuthCard";

export default function OsmProductContent({
  loggedIn,
}: {
  loggedIn: boolean;
}) {
  const reduce = useReducedMotion();

  // The signup/login flow itself lives in the shared AuthCard component.
  // We only track which view it's on: once the user is filling in details,
  // the message panel calms down (dims slightly) so the card holds focus.
  const [cardView, setCardView] = useState<AuthCardView>("signup-start");
  const dimmed = !loggedIn && cardView !== "signup-start";

  // Scroll handoff: the hero dims slightly as it leaves the viewport…
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroFade = useTransform(heroProgress, [0, 0.9], [1, 0.35]);

  return (
    <div className="overflow-hidden bg-[#18181b] text-white">
      {/* ============ HERO ============ */}
      <motion.section
        ref={heroRef}
        style={reduce ? undefined : { opacity: heroFade }}
        className="relative overflow-hidden"
      >
        {/* two-column start page: message left, action right */}
        <div className="mx-auto grid min-h-svh w-full max-w-[1440px] place-content-center gap-6 px-5 py-8 sm:px-6 lg:grid-cols-[1.55fr_1fr] lg:place-content-stretch lg:items-stretch lg:gap-8 lg:py-4 xl:gap-12">
          {/* small phones: just the brand, Facebook style */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex items-center justify-center gap-2.5 lg:hidden"
          >
            <Image
              src="/osm-assets/logo/OSM_logo_gradient_social_fixed.svg"
              alt="OSM logo"
              width={56}
              height={56}
              className="h-[52px] w-[52px]"
            />
            <span className="text-xl font-bold leading-none tracking-tight text-white">
              One-Man Social Media
            </span>
          </motion.div>

          {/* left — the emotional message panel (tablet and up) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative hidden w-full overflow-hidden rounded-[24px] lg:block">
              <div className="relative h-full min-h-[calc(100svh-2rem)] w-full overflow-hidden rounded-[24px] bg-[#110c1e]">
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
                      sizes="(max-width: 1024px) 100vw, 60vw"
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

                {/* brand lockup, top-left of the panel */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.35 }}
                  className="absolute left-5 top-5 flex items-center gap-2.5 sm:left-7 sm:top-6"
                >
                  <Image
                    src="/osm-assets/logo/OSM_logo_gradient_social_fixed.svg"
                    alt="OSM logo"
                    width={52}
                    height={52}
                    className="h-12 w-12 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                  />
                  <span className="text-xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                    One-Man Social Media
                  </span>
                </motion.div>

                {/* panel copy */}
                <div className="absolute inset-0 flex items-center justify-center px-6">
                  <div className="max-w-xl text-center">
                    {/* word-by-word mask reveal */}
                    <h2 className="text-[2.6rem] font-black leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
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

                {/* calm-down dim while the signup form is open */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-black/50 transition-opacity duration-500 ${
                    dimmed ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
          </motion.div>

          {/* right — the action column */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="flex items-center justify-center lg:pb-0"
          >
            <div className="flex w-[min(24rem,88vw)] flex-col items-center">
              {loggedIn ? (
                <div className="w-full rounded-[24px] bg-[#232228] px-5 py-8 text-center shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] sm:px-6 sm:py-10">
                  <h1 className="text-[26px] font-bold tracking-[-0.02em] sm:text-3xl">
                    Start using OSM
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Start your private AI social feed in seconds.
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
                  startSubtitle="Start your private AI social feed in seconds."
                  onViewChange={setCardView}
                />
              )}

              {/* from-the-makers mark, Meta style */}
              <Link
                href="/"
                className="mt-7 flex items-center justify-center gap-2 no-underline opacity-75 transition-opacity hover:opacity-100"
              >
                <Image
                  src="/ConvoSatya.png"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
                <span className="text-[15px] font-semibold tracking-tight text-white">
                  ConvoSatya
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>


    </div>
  );
}
