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
            className="flex cursor-pointer items-center gap-2.5 text-lg font-bold tracking-tight text-white sm:text-2xl"
          >
            <Image
              src="/osm-assets/logo/OSM_logo_gradient_social_fixed.svg"
              alt=""
              width={48}
              height={48}
              className="h-11 w-11 sm:h-12 sm:w-12"
            />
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
                  requestedView={requestedView}
                  onViewChange={setCardView}
                />
              )}
            </motion.div>
          </div>
        </div>
      </motion.section>


    </div>
  );
}
