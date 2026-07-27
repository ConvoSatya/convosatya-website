"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./chrome";
import DigitalSection from "./DigitalSection";
import ProductsSection from "./ProductsSection";

const ASSET = "/convosatya-landing-assets";

/* Shared fade-up used by the hero headline */
const rise = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: 0.1 * i, ease: EASE },
  }),
};

/* ---------------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------------- */

export default function LandingPage() {
  const reduce = useReducedMotion();

  return (
    <div className="bg-[#050508] text-[#F7F3EC]">
      <HeroSection reduce={reduce} />

      {/* Soft-white chapter: the shift */}
      <div id="shift" className="bg-[#FAF7F1] text-[#1C1B22]">
        <DigitalSection reduce={reduce} />
      </div>

      {/* Dark interlude: the question */}
      <QuestionSection reduce={reduce} />

      {/* Soft-white chapter: thesis + products */}
      <div className="relative z-10 rounded-[2rem] bg-[#FAF7F1] text-[#1C1B22] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] sm:rounded-[3rem]">
        <ThesisSection reduce={reduce} />
        <ProductsSection reduce={reduce} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Hero: “The world is always talking.”
 * ------------------------------------------------------------------------- */

function HeroSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="relative flex flex-col overflow-hidden bg-[#090E0D] text-white sm:min-h-[100svh]">
      <style>{`
        @keyframes heroScrollCue { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
        .hero-scroll-cue-arrow { animation: heroScrollCue 2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-scroll-cue-arrow { animation: none; } }
      `}</style>

      {/* Site navbar */}
      <Navbar />

      {/* Teal beam falling from the top edge, like scam.ai's top-down blue
          highlight — a single committed hue, no competing second color. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(20,184,166,0.35), transparent 60%)",
        }}
      />

      {/* Contained hero content — single centered column. min-h (not h) so
          the copy can grow on narrow desktop widths instead of clipping.
          max-w-5xl (not 3xl) so "Make digital conversations" actually fits
          on one line at the large desktop headline size instead of
          wrapping again and breaking the intended two-line layout. */}
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-5 pb-10 pt-[calc(var(--navbar-h)+clamp(32px,8vw,56px)+env(safe-area-inset-top,0px))] text-center sm:px-8 sm:pb-10 sm:pt-24 md:justify-center md:pb-8 md:pt-24">
        <h1 className="text-balance text-[clamp(2rem,0.54rem+8.57vw,2.625rem)] font-semibold leading-[1.05] tracking-tight text-white sm:text-[3.4rem] lg:text-[4rem]">
          {/* Phone: three balanced lines */}
          <span className="sm:hidden">
            <motion.span
              variants={rise}
              custom={1}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="block"
            >
              Make digital
            </motion.span>
            <motion.span
              variants={rise}
              custom={2}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="block"
            >
              conversations <span className="text-teal-400">safer</span>
            </motion.span>
            <motion.span
              variants={rise}
              custom={3}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="block"
            >
              and <span className="text-purple-200">more meaningful</span>.
            </motion.span>
          </span>

          {/* Desktop: two balanced lines */}
          <span className="hidden sm:block">
            <motion.span
              variants={rise}
              custom={1}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="block"
            >
              Make digital conversations
            </motion.span>
            <motion.span
              variants={rise}
              custom={2}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="block"
            >
              <span className="text-teal-400">safer</span> and{" "}
              <span className="text-purple-200">more meaningful</span>.
            </motion.span>
          </span>
        </h1>

        <motion.p
          variants={rise}
          custom={4}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="mt-6 max-w-[650px] text-balance text-[17px] leading-[1.7] text-white/70 sm:text-[18px]"
        >
          <span className="block">
            <span className="text-teal-400">FAUST</span> helps people
            recognize scams in conversations.
          </span>
          <span className="mt-2 block">
            <span className="text-purple-200">OSM</span> gives you your own
            private social media with AI agents.
          </span>
        </motion.p>

        <motion.div
          variants={rise}
          custom={5}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="mt-5 sm:mt-8"
        >
          <a
            href="#products"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[14px] font-semibold tracking-tight text-stone-900 no-underline shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] transition-colors duration-200 hover:bg-teal-400"
          >
            Explore FAUST and OSM
          </a>
        </motion.div>

        {/* Trust row */}
        <motion.div
          variants={rise}
          custom={6}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="mt-5 sm:mt-[28px]"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-400">
            Member of
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <Image
              src="/nvidia.png"
              alt="NVIDIA Inception Program"
              width={501}
              height={217}
              className="h-[42px] w-auto"
            />
            <span aria-hidden className="h-5 w-px bg-stone-300" />
            <Image
              src={`${ASSET}/aws.png`}
              alt="AWS Activate"
              width={960}
              height={575}
              className="h-6 w-auto"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue — bottom center, nudges toward the next section */}
      <a
        href="#shift"
        aria-label="Scroll to the next section"
        className="hero-scroll-cue absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center justify-center text-white/50 no-underline sm:bottom-14"
      >
        <svg
          className="hero-scroll-cue-arrow"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * The question. A quiet dark interlude between the light chapters.
 * ------------------------------------------------------------------------- */
function QuestionSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24">
      {/* a single, slow breathing ring — the only ornament allowed here */}
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { scale: [1, 1.06, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
      />

      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 30, filter: "blur(14px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.2, ease: EASE }}
          className="text-balance text-3xl font-medium leading-[1.3] tracking-tight text-white/90 sm:text-[2.6rem]"
        >
          But how many of these conversations are{" "}
          <span className="text-teal-300">safe</span>?
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 30, filter: "blur(14px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
          className="mt-7 text-balance text-3xl font-medium leading-[1.3] tracking-tight text-white/90 sm:text-[2.6rem]"
        >
          And how many are actually{" "}
          <span className="text-purple-300">meaningful</span>?
        </motion.p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * The thesis. “rethinking” carries the weight.
 * ------------------------------------------------------------------------- */
function ThesisSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24 sm:px-8 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 42% at 50% 46%, rgba(20,184,166,0.11), transparent 72%)",
        }}
        aria-hidden
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-900/[0.05] sm:h-[44rem] sm:w-[44rem]"
      />

      <div id="thesis" className="relative mx-auto w-full max-w-5xl text-center">
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-stone-900 sm:text-6xl lg:text-7xl"
        >
          We are{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
              rethinking
            </span>
            {/* hand-drawn underline, drawn on scroll */}
            <svg
              viewBox="0 0 240 16"
              className="absolute -bottom-2 left-0 w-full sm:-bottom-3"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="underlineRethinking" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#16a34a" />
                  <stop offset="1" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
              <motion.path
                d="M6 11 C 62 4, 168 3, 234 9"
                stroke="url(#underlineRethinking)"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
              />
            </svg>
          </span>{" "}
          digital conversations.
        </motion.h2>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 30, filter: "blur(14px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.2, ease: EASE }}
          className="mt-12 text-balance text-lg font-medium leading-relaxed tracking-tight text-stone-500 sm:mt-16 sm:text-3xl lg:text-4xl"
        >
          . . . and the <span className="text-stone-900">best </span>part?
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="mt-3"
        >
          <a
            target="_blank"
            rel="noreferrer"
            href="https://arxiv.org/abs/2607.11707"
            className="group relative inline-flex items-center gap-3 text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          >
            <span className="relative bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
              Research-based
              <svg
                viewBox="0 0 240 16"
                className="absolute -bottom-4 left-0 w-full transition-transform duration-300 group-hover:scale-x-[1.03] sm:-bottom-5"
                fill="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="underlineResearch" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#16a34a" />
                    <stop offset="1" stopColor="#14b8a6" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M6 11 C 62 4, 168 3, 234 9"
                  stroke="url(#underlineResearch)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
                />
              </svg>
            </span>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-7 sm:w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>{" "}
        </motion.div>

      </div>
    </section>
  );
}
