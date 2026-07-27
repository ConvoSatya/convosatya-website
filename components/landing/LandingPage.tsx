"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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

      {/* Soft-white chapter: thesis + products */}
      <div className="relative z-10 rounded-[2rem] bg-[#FAF7F1] text-[#1C1B22] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] sm:rounded-[3rem]">
        <ThesisSection reduce={reduce} />
        <ProductsSection reduce={reduce} />
      </div>

      {/* Dark chapter: the people and research behind ConvoSatya */}
      <TeamIntroSection reduce={reduce} />
      <MeetTeamSection reduce={reduce} />

      {/* Dark closer: one last nudge toward the products, right before the footer */}
      <FinalCtaSection reduce={reduce} />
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
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-5 pb-4 pt-[calc(var(--navbar-h)+clamp(32px,8vw,56px)+env(safe-area-inset-top,0px))] text-center sm:px-8 sm:pb-4 sm:pt-24 md:justify-center md:pb-3 md:pt-24">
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
 * Both lines start hidden. Listeners live on `window` from the start (no
 * "cursor must be over the section" requirement) but only act once the
 * section's own current position — checked fresh with getBoundingClientRect
 * on every single wheel/touch event, not a cached flag from an async
 * IntersectionObserver callback — shows it's reached the trigger band.
 * Checking live on every event (rather than trusting a flag that IO only
 * updates after the fact) is what stops a fast/large gesture from skipping
 * the whole section: even a big scroll fires a burst of wheel events, and
 * as soon as any one of them sees the section has entered the band, that
 * event is consumed and reveals the first line — the rest of that same
 * gesture is dropped, so the page can't fly past it.
 *
 * First qualifying gesture reveals line one and is consumed. Next
 * qualifying gesture (after a short cooldown) reveals line two and is
 * consumed. Every gesture after that passes through untouched and the
 * listeners are removed for good — scrolling back up never replays it.
 *
 * prefers-reduced-motion: both lines shown immediately, nothing attached.
 * ------------------------------------------------------------------------- */
function QuestionSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0); // 0 hidden, 1 first shown, 2 both shown

  useEffect(() => {
    if (reduce) return;

    const el = sectionRef.current;
    if (!el) return;

    let completed = false;
    let cooldown = false;
    let touchStartY: number | null = null;
    let touchConsumed = false;

    // Generous, early band: active from the moment the section starts
    // entering the bottom of the screen until it's nearly scrolled off
    // the top — "central part of the viewport" as the target, but wide
    // and early enough that a fast scroll can't clear it in one jump.
    const inTriggerBand = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return rect.top < vh * 0.8 && rect.bottom > vh * 0.05;
    };

    const advance = () => {
      if (completed || cooldown) return;
      setPhase((p) => {
        const next = Math.min(p + 1, 2);
        if (next === 2) {
          completed = true; // the next gesture, of either kind, is free
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("touchstart", onTouchStart);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("touchend", onTouchEnd);
        }
        return next;
      });
      cooldown = true;
      window.setTimeout(() => {
        cooldown = false;
      }, 550);
    };

    function onWheel(e: WheelEvent) {
      if (completed) return;
      if (e.deltaY <= 6) return; // ignore scroll-up and tiny trackpad jitter
      if (!inTriggerBand()) return;
      e.preventDefault();
      advance();
    }

    function onTouchStart(e: TouchEvent) {
      touchStartY = e.touches[0]?.clientY ?? null;
      touchConsumed = false;
    }

    function onTouchMove(e: TouchEvent) {
      if (completed || touchStartY == null) return;
      // Already used this continuous touch to advance — keep consuming its
      // remaining moves so the same swipe can't also trigger a scroll.
      if (touchConsumed) {
        if (inTriggerBand()) e.preventDefault();
        return;
      }
      const delta = touchStartY - (e.touches[0]?.clientY ?? touchStartY);
      if (delta > 14 && inTriggerBand()) {
        touchConsumed = true;
        e.preventDefault();
        advance();
      }
    }

    function onTouchEnd() {
      touchStartY = null;
      touchConsumed = false;
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [reduce]);

  // Reduced motion shows both lines immediately regardless of phase, since
  // the effect above returns early and never intercepts or advances it.
  const showFirst = reduce || phase >= 1;
  const showSecond = reduce || phase >= 2;

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center bg-[#090E0D] px-6 py-10 sm:py-16 lg:min-h-[320px] lg:py-0"
    >
      <div className="text-balance text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={showFirst ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto max-w-2xl text-lg font-medium leading-[1.35] tracking-tight text-white/90 sm:text-[2.25rem] lg:max-w-5xl lg:whitespace-nowrap lg:text-[2rem]"
        >
          But how many of these conversations are{" "}
          <span className="text-teal-400">safe</span>?
        </motion.p>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={showSecond ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto mt-2 max-w-2xl text-lg font-medium leading-[1.35] tracking-tight text-white/90 sm:mt-3 sm:text-[2.25rem]"
        >
          And how many are actually{" "}
          <span className="text-purple-200">meaningful</span>?
        </motion.p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * The thesis. Compact intro — no animation, no ornament.
 * ------------------------------------------------------------------------- */
const thesisRise = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.12 * i, ease: EASE },
  }),
};

function ThesisSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="px-6 pb-4 pt-16 sm:px-8 sm:pb-6 sm:pt-20">
      <div id="thesis" className="mx-auto w-full max-w-5xl text-center">
        <motion.p
          custom={0}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600"
        >
          Our approach
        </motion.p>

        <motion.h2
          custom={1}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-4 text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-stone-900 sm:text-5xl"
        >
          Two products. One belief.
        </motion.h2>

        <motion.p
          custom={2}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto mt-4 max-w-2xl text-balance text-base leading-relaxed text-stone-500 sm:text-xl"
        >
          Digital conversations should be safer, more meaningful, and in{" "}
          <span className="text-teal-500">your control</span>.
        </motion.p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Team — research introduction. Credibility first, people next (later).
 * Deep charcoal chapter, compact, no ornament. Team photos/profiles follow
 * below this in a future pass.
 * ------------------------------------------------------------------------- */
function TeamIntroSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="bg-[#0B0B10] px-6 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-16">
      <div className="mx-auto w-full max-w-5xl text-center">
        <motion.p
          custom={0}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-400"
        >
          Behind the products
        </motion.p>

        <motion.h2
          custom={1}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-4 text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-5xl"
        >
          Built through six months of research.
        </motion.h2>

        <motion.p
          custom={2}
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
          custom={3}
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-400 no-underline transition-colors duration-200 hover:text-teal-300"
          >
            Read the research <span aria-hidden>↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Section 8: Meet the Team.
 *
 * Profile data (name, title, one-line focus, photo, LinkedIn) is reused
 * verbatim from app/team/page.tsx — same two founders, same copy, same
 * images — so the landing page never drifts from that source of truth.
 * No advisor entry exists there yet, so only the two founders render here.
 *
 * Same charcoal chapter as the research intro above it (no new background,
 * no extra top padding — that section's own bottom padding is the gap),
 * so this reads as a continuation of the research story rather than a
 * separate corporate team grid.
 * ------------------------------------------------------------------------- */
function LinkedInIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

const teamMembers = [
  {
    name: "Ahmed Omar Salim Adnan",
    title: "Founder",
    focus:
      "Founder and AI product builder leading ConvoSatya’s vision, research, system architecture, and core product execution",
    notes: [
      "Industry experience across data science, machine learning, and AI product development",
      "3 research papers spanning NLP, computer vision, and AI cybersecurity",
      "Peer reviewer for Pattern Recognition · 10 reviews completed",
    ],
    image: "/team/omar-color.png",
    linkedin: "https://www.linkedin.com/in/ahmed-omars/",
    // Source photo sits slightly wider/smaller in frame than Yogananda's —
    // a modest zoom brings his face to a matching visual weight. Anchored
    // near the top edge so the extra scale crops from the bottom and sides
    // without cutting into his hairline.
    scale: 1.06,
  },
  {
  name: "Yogananda Manjunath",
  title: "Co-Founder",
  focus:
    "Leading product direction, user experience, brand development, and go-to-market strategy",
  notes: [
    "Product and UX strategy across OSM and FAUST",
    "Brand positioning and go-to-market execution",
    <>
      Volunteer at{" "}
      <a
        href="https://www.aicollective.com/"
        target="_blank"
        rel="noreferrer"
        className="rounded-sm text-inherit no-underline transition-opacity duration-200 hover:underline hover:opacity-80 focus-visible:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-500"
      >
        The AI Collective
      </a>{" "}
      | World&rsquo;s Largest AI Community
    </>,
  ],
  image: "/team/yogananda-color.png",
  linkedin: "https://www.linkedin.com/in/yogananda-manjunath-827113227/",
  scale: 1,
},
];

function MeetTeamSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section
      id="team"
      className="bg-[#FAF7F1] px-6 py-16 text-[#1C1B22] sm:px-8 sm:py-20"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          custom={0}
          variants={thesisRise}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-600">
            Meet the team
          </p>
          <h2 className="mt-4 text-balance text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-stone-900 sm:text-3xl">
            The people behind ConvoSatya.
          </h2>
        </motion.div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 sm:mt-12 sm:flex-row sm:items-stretch sm:justify-center sm:gap-8 md:gap-10">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              custom={i + 1}
              variants={thesisRise}
              initial={reduce ? false : "hidden"}
              whileInView={reduce ? undefined : "show"}
              viewport={{ once: true, margin: "-100px" }}
              className="flex w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_20px_45px_-32px_rgba(28,27,34,0.3)]"
            >
              <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden">
                <Image
                  src={member.image}
                  alt={`${member.name} photo`}
                  fill
                  className="object-cover object-center"
                  style={
                    member.scale !== 1
                      ? {
                          transform: `scale(${member.scale})`,
                          transformOrigin: "50% 12%",
                        }
                      : undefined
                  }
                  sizes="(max-width: 640px) 100vw, 380px"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold leading-tight text-stone-900 sm:text-xl">
                    {member.name}
                  </h3>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-semibold text-stone-600 no-underline transition-colors duration-200 hover:border-teal-500/50 hover:text-teal-600"
                  >
                    <LinkedInIcon size={13} />
                    LinkedIn
                  </a>
                </div>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-600">
                  {member.title}
                </p>
                <p className="mt-2 text-[13px] leading-6 text-stone-500 sm:text-sm">
                  {member.focus}
                </p>
                {member.notes.map((note, noteIndex) => (
                  <p
                    key={noteIndex}
                    className="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-stone-400"
                  >
                    <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                    <span>{note}</span>
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Final CTA — one last, compact nudge toward the products, right before
 * the footer. Same charcoal as the research/team chapters above it so the
 * dark → light → dark rhythm reads as intentional, not a jarring flip.
 * ------------------------------------------------------------------------- */
function FinalCtaSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="flex items-center justify-center bg-[#0B0B10] px-6 py-14 text-center sm:px-8 sm:py-0 sm:min-h-[280px]">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h2 className="text-balance text-2xl font-semibold leading-snug tracking-tight text-white/95 sm:text-3xl md:text-[2.25rem]">
          <span className="block">
            Safer conversations with <span className="text-teal-400">FAUST</span>.
          </span>
          <span className="block">
            More meaningful ones with <span className="text-purple-200">OSM</span>.
          </span>
        </h2>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/products/faust"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-teal-700 sm:w-auto"
          >
            Explore FAUST →
          </Link>
          <Link
            href="/products/osm"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white/90 no-underline transition-colors duration-200 hover:border-purple-300/50 hover:text-purple-200 sm:w-auto"
          >
            Try OSM →
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
