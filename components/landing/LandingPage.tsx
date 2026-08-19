"use client";

import Navbar from "@/components/Navbar";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./chrome";
import DigitalSection from "./DigitalSection";
import ProductsSection from "./ProductsSection";
import QuestionSection from "./QuestionSection";

const ASSET = "/convosatya-landing-assets";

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
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#07090A] text-white">
      <style>{`
        @keyframes heroScrollCue { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
        .hero-scroll-cue-arrow { animation: heroScrollCue 2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-scroll-cue-arrow { animation: none; } }
      `}</style>

      {/* Background video — back-most visual layer. Establishes first: a
          slow fade + very slight scale-settle, no filter animation so the
          existing brightness/contrast/saturation treatment stays constant. */}
      <motion.video
        autoPlay
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        style={{
          filter: "brightness(1.15) contrast(1.12) saturate(1.15)",
          transformOrigin: "center center",
        }}
        onEnded={(event) => {
          // Native `loop` can stall at the restart in some browsers (it
          // fires `pause` at the loop point and never resumes). Driving
          // the restart manually — seek to 0, then explicitly play once
          // the seek lands — works around that without React state or a
          // second video layer.
          const video = event.currentTarget;

          const resumePlayback = () => {
            const playPromise = video.play();
            if (playPromise) {
              playPromise.catch(() => {
                // The browser may block playback if the page is no longer active.
              });
            }
          };

          video.addEventListener("seeked", resumePlayback, {
            once: true,
          });

          video.currentTime = 0;
        }}
        initial={
          reduce
            ? false
            : {
                opacity: 0,
                scale: 1.04,
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          opacity: {
            duration: 1.4,
            delay: 0,
            ease: EASE,
          },
          scale: {
            duration: 1.6,
            delay: 0,
            ease: EASE,
          },
        }}
      >
        <source src={`${ASSET}/hero-video.mp4`} type="video/mp4" />
      </motion.video>

      {/* Readability overlays — above the video, below the content */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/18" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/20"
      />

      {/* Restrained atmospheric glow — above the video, below the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 68%, rgba(72, 158, 255, 0.18) 0%, rgba(35, 105, 255, 0.07) 32%, transparent 60%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Site navbar — above the video + overlays. Opacity-only wrapper so
          Navbar's own fixed positioning/functionality is untouched. */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.7,
          delay: 0.15,
          ease: EASE,
        }}
      >
        <Navbar />
      </motion.div>

      {/* Hero content — above the video + overlays. Centered as one group
          (headline + CTA) within the space between the fixed navbar and
          the bottom scroll cue: pt clears the navbar, pb clears the arrow. */}
      <div className="relative z-20 flex w-full flex-1 flex-col items-center justify-center px-5 pt-[calc(var(--navbar-h)+env(safe-area-inset-top,0px))] pb-[10vh] text-center sm:px-8 md:pb-[24vh]">
        <motion.h1
          className="mx-auto w-full max-w-2xl text-balance text-[clamp(1.9rem,0.3rem+8vw,2.6rem)] font-semibold leading-[1.05] tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.15] md:max-w-3xl lg:max-w-[46rem] lg:text-[3.1rem] xl:max-w-[58rem] xl:text-[3.75rem] xl:leading-[1.1] xl:tracking-[-0.015em]"
          initial={
            reduce
              ? false
              : {
                  opacity: 0,
                  y: 20,
                  filter: "blur(6px)",
                }
          }
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: EASE,
          }}
        >
          {/* Phone: four balanced lines — static spans, the whole
              headline animates together as one unit above. Font size
              stays on the fluid clamp() below so this holds its exact
              breaks and scales with viewport width instead of wrapping
              differently across phone sizes. */}
          <span className="sm:hidden">
            <span className="block">Make digital</span>
            <span className="block">conversations</span>
            <span className="block">
              <span className="text-teal-400">safer</span> and
            </span>
            <span className="block">
              more <span className="text-purple-200">meaningful</span>.
            </span>
          </span>

          {/* Desktop: two deliberate lines, wide enough at lg/xl to hold
              this exact break instead of auto-wrapping mid-phrase. */}
          <span className="hidden sm:block">
            <span className="block">Make digital conversations</span>
            <span className="block">
              <span className="text-teal-400">safer</span> and more{" "}
              <span className="text-purple-200">meaningful</span>.
            </span>
          </span>
        </motion.h1>

        <div className="flex w-full max-w-[820px] flex-col items-center text-center">
          <motion.p
            className="mx-auto mt-3 max-w-[820px] text-center text-lg font-normal leading-relaxed text-white/70 sm:mt-4 md:text-xl"
            initial={
              reduce
                ? false
                : {
                    opacity: 0,
                    y: 16,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.65,
              ease: EASE,
            }}
          >
            Human-centered AI that helps people stay safe and connect better.
          </motion.p>

          <motion.div
            initial={
              reduce
                ? false
                : {
                    opacity: 0,
                    y: 14,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.9,
              ease: EASE,
            }}
            className="mt-5 sm:mt-6"
          >
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full border border-white/55 bg-[#050B14]/60 px-8 py-3.5 text-sm font-medium text-white no-underline backdrop-blur-md transition-all duration-300 shadow-[0_0_30px_rgba(68,156,255,0.18),inset_0_1px_0_rgba(255,255,255,0.18)] hover:border-white/70 hover:bg-white/12 hover:shadow-[0_0_38px_rgba(68,156,255,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
            >
              Explore FAUST and OSM
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — bottom center, nudges toward the next section. A
          44x44 hit area around the small visible arrow, reusing the
          existing "#shift" id already on Section 2's outermost wrapper.
          Appears last: an opacity-only wrapper around the anchor, since
          the anchor's own CSS bob animation already drives its transform
          and shouldn't be fought by a Motion transform on the same element. */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.6,
          delay: 1.3,
          ease: EASE,
        }}
      >
        <a
          href="#shift"
          aria-label="Scroll to the next section"
          className="hero-scroll-cue absolute bottom-5 left-1/2 z-30 inline-flex h-11 w-11 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full text-white/55 no-underline transition-all duration-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:bottom-7"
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
      </motion.div>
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
          Built through years of research.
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

