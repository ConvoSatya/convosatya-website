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
      <QuestionSection />

      {/* Soft-white chapter: shared product showcase (heading now lives
          inside ProductsSection, alongside the product it introduces) */}
      <div className="relative z-10 rounded-[2rem] bg-[#FAF7F1] text-[#1C1B22] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] sm:rounded-[3rem]">
        <ProductsSection reduce={reduce} />
      </div>

      {/* Dark chapter: the research behind ConvoSatya */}
      <TeamIntroSection reduce={reduce} />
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

      {/* Ambient glow behind the right-side visual — teal on the left,
          purple on the right, echoing "safer"/"more meaningful" and giving
          the illustration a soft halo instead of sitting flat on the bg. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 30% 45%, rgba(45,212,191,0.16), transparent 65%), radial-gradient(ellipse 55% 50% at 78% 55%, rgba(216,180,254,0.14), transparent 65%)",
        }}
      />

      {/* Contained hero content — two columns at lg: left content column
          (~40%) + right visual column (~60%, enlarged from the original
          45/55 split so the illustration reads as a real presence rather
          than a small accent), left-aligned, begun from a left content
          margin instead of centered on the page. Below lg, a single
          stacked column: text, CTA, trust row, then the image last, same
          left alignment throughout. */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-10 pt-[calc(var(--navbar-h)+clamp(32px,8vw,56px)+env(safe-area-inset-top,0px))] sm:px-8 sm:pb-12 sm:pt-24 md:justify-center md:pb-10 md:pt-24 lg:grid lg:grid-cols-[40fr_60fr] lg:items-center lg:gap-10 lg:px-12 lg:py-24 lg:pb-24 xl:px-16 xl:gap-14">
        {/* Left column — headline, CTA, trust row */}
        <div className="flex flex-col items-start text-left">
          <h1 className="text-balance text-[clamp(2.1rem,0.5rem+9.2vw,2.8rem)] font-semibold leading-[1.05] tracking-tight text-white sm:text-[3.6rem] lg:text-[3.7rem] xl:text-[4.4rem]">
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

          <motion.div
            variants={rise}
            custom={3}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="mt-8 sm:mt-10"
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
            custom={4}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="mt-5 sm:mt-[28px]"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-400">
              Member of
            </p>
            <div className="mt-3 flex items-center gap-3">
              <Image
                src="/nvidia.png"
                alt="NVIDIA Inception Program"
                width={501}
                height={217}
                className="h-[42px] w-auto"
              />
              <span aria-hidden className="h-5 w-px bg-stone-300" />
              {/* Same two-clipped-copies treatment as the footer's AWS mark:
                  white "aws" wordmark on top, original orange smile below,
                  so it reads clearly on this dark background too. */}
              <span
                role="img"
                aria-label="AWS Activate"
                className="relative inline-block h-6 w-10"
              >
                <Image
                  src={`${ASSET}/aws.png`}
                  alt=""
                  aria-hidden
                  fill
                  sizes="40px"
                  className="object-contain brightness-0 invert"
                  style={{ clipPath: "inset(0 0 41% 0)" }}
                />
                <Image
                  src={`${ASSET}/aws.png`}
                  alt=""
                  aria-hidden
                  fill
                  sizes="40px"
                  className="object-contain"
                  style={{ clipPath: "inset(59% 0 0 0)" }}
                />
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right column — visual area. Structural placement only for this
            pass: no gradient/mask/parallax treatment yet, so the source
            image's white background still shows as a plain rectangle. */}
        <div className="mt-10 w-full lg:mt-0">
          <Image
            src={`${ASSET}/hero-conversation.png`}
            alt="Two robots having a conversation with speech bubbles"
            width={1718}
            height={916}
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </div>

      {/* Scroll cue — bottom center, nudges toward the next section */}
      <a
        href="#shift"
        aria-label="Scroll to the next section"
        className="hero-scroll-cue absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center justify-center text-white/50 no-underline sm:bottom-8"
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
 * The question. A short, compact bridge into FAUST and OSM.
 *
 * Plain static section — no scroll listeners, no staged reveal, no pinning.
 * It sits in normal document flow and scrolls exactly like any other block
 * of content, at the same speed as everything else, on every device.
 * ------------------------------------------------------------------------- */
function QuestionSection() {
  return (
    <section className="relative flex items-center justify-center bg-[#090E0D] px-6 py-10 sm:py-16 lg:min-h-[320px] lg:py-0">
      <div className="text-balance text-center">
        <p className="mx-auto max-w-2xl text-lg font-medium leading-[1.35] tracking-tight text-white/90 sm:text-[2.25rem] lg:max-w-5xl lg:whitespace-nowrap lg:text-[2rem]">
          But how many of these conversations are{" "}
          <span className="text-teal-400">safe</span>?
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-lg font-medium leading-[1.35] tracking-tight text-white/90 sm:mt-3 sm:text-[2.25rem]">
          And how many are actually{" "}
          <span className="text-purple-200">meaningful</span>?
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Shared stagger used by TeamIntroSection (the "Two products. One belief."
 * heading + supporting sentence now live inside ProductsSection itself,
 * alongside the product they introduce).
 * ------------------------------------------------------------------------- */
const thesisRise = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.12 * i, ease: EASE },
  }),
};

/* ---------------------------------------------------------------------------
 * Team — research introduction. Credibility first, people next (later).
 * Deep charcoal chapter, compact, no ornament. Team photos/profiles follow
 * below this in a future pass.
 * ------------------------------------------------------------------------- */
function TeamIntroSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="bg-[#0B0B10] px-6 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-16">
      <div className="mx-auto w-full max-w-5xl text-center">
        <motion.h2
          custom={0}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-5xl"
        >
          Built through six months of research.
        </motion.h2>

        <motion.p
          custom={1}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto mt-4 max-w-2xl text-balance text-base leading-relaxed text-white/60 sm:text-xl"
        >
          Our work on conversational scam detection began as research and
          evolved into the products we are building today.
        </motion.p>

        <motion.div
          custom={2}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-6"
        >
          <a
            href="https://arxiv.org/abs/2607.11707"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-base font-semibold text-teal-400 no-underline transition-colors duration-200 hover:text-teal-300 sm:text-lg"
          >
            Read the research <span aria-hidden>↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

