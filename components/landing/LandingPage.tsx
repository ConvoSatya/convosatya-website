"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import { useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { EASE } from "./chrome";
import DigitalSection from "./DigitalSection";
import ProductsSection from "./ProductsSection";
import PurposeSection from "./PurposeSection";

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

// Lighter experience on phones: skip parallax and continuous animation so the
// page loads fast and scrolls smoothly. The server snapshot assumes mobile so
// heavy motion only mounts once we know we're on a desktop viewport.
const MOBILE_QUERY = "(max-width: 767px)";
function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
const getIsMobile = () => window.matchMedia(MOBILE_QUERY).matches;
const getIsMobileServer = () => true;

export default function LandingPage() {
  const reduce = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getIsMobile,
    getIsMobileServer,
  );
  const lite = Boolean(reduce) || isMobile;

  return (
    <div className="bg-[#050508] text-[#F7F3EC]">
      <HeroSection reduce={reduce} lite={lite} />

      {/* Soft-white chapter: the shift */}
      <div
        id="shift"
        className="relative z-10 rounded-[2rem] bg-[#FAF7F1] text-[#1C1B22] shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.8)] sm:rounded-[3rem]"
      >
        <DigitalSection reduce={reduce} lite={lite} />
      </div>

      {/* Dark interlude: the question */}
      <QuestionSection reduce={reduce} />

      {/* Soft-white chapter: thesis + products */}
      <div className="relative z-10 rounded-[2rem] bg-[#FAF7F1] text-[#1C1B22] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] sm:rounded-[3rem]">
        <ThesisSection reduce={reduce} />
        <ProductsSection reduce={reduce} />
        <PurposeSection reduce={reduce} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Hero: “The world is always talking.”
 * An editorial cream card inset on the dark frame — photo on the right,
 * copy on the left, live conversation chips floating over the image.
 * ------------------------------------------------------------------------- */

function HeroSection({
  reduce,
  lite,
}: {
  reduce: boolean | null;
  lite: boolean;
}) {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 46]);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <style>{`
        @keyframes heroTyping { 0%, 100% { opacity: 0.25; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-2px); } }
        .hero-typing-dot { animation: heroTyping 1.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-typing-dot { animation: none; } }
      `}</style>

      {/* Site navbar — sits on the dark frame above the card */}
      <Navbar />

      {/* ===== Cream editorial card ===== */}
      <div className="flex flex-1 px-3 pb-3 pt-[4.6rem] sm:px-4 sm:pb-4 sm:pt-[5.2rem]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.992 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative flex flex-1 flex-col overflow-hidden rounded-[1.75rem] bg-[#F5EFE6] text-[#1C1B22] sm:rounded-[2.25rem]"
        >
          {/* Photo — right side on desktop, stacked below copy on mobile.
              overflow-hidden clips the parallax bleed so the cream blend
              reaches the photo's true edge without a seam. */}
          <div className="relative order-last mx-5 mb-5 h-72 overflow-hidden rounded-2xl md:pointer-events-none md:absolute md:inset-y-0 md:right-0 md:order-none md:m-0 md:h-auto md:w-[58%] md:rounded-none">
            <motion.div
              style={lite ? undefined : { y: imgY }}
              className="absolute inset-0 md:inset-[-8%]"
            >
              {/* Mirrored so the subject sits clear of the cream blend,
                  toward the right of the frame. */}
              <Image
                src={`${ASSET}/hero-editorial.jpg`}
                alt="A person mid-conversation"
                fill
                priority
                sizes="(max-width: 767px) 92vw, 58vw"
                className="-scale-x-100 object-cover object-left"
              />
            </motion.div>
            {/* cream blend so the photo melts into the card (desktop only) */}
            <div className="absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-[#F5EFE6] via-[#F5EFE6]/60 to-transparent md:block" />
            <div className="absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-[#F5EFE6]/70 to-transparent md:block" />
          </div>

          {/* Copy */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-7 py-14 text-center sm:px-12 md:max-w-[50%] md:items-start md:pl-16 md:pr-8 md:text-left lg:pl-28 lg:pr-10 xl:pl-36">
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-stone-900 sm:text-6xl lg:text-[4.2rem]">
              <motion.span
                variants={rise}
                custom={1}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                The world is
              </motion.span>
              <motion.span
                variants={rise}
                custom={2}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                always{" "}
                <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
                  talking
                </span>
                .
              </motion.span>
            </h1>

            <motion.p
              variants={rise}
              custom={4}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mt-7 max-w-md text-balance text-base leading-8 text-stone-600 sm:text-lg"
            >
              Billions of conversations happen every day- across families,
              friends, work, communities, strangers, and screens.
            </motion.p>

            <motion.div
              variants={rise}
              custom={5}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.015 }}
                whileTap={reduce ? undefined : { scale: 0.985 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <a
                  href="#products"
                  className="inline-flex items-center rounded-full bg-stone-900 px-6 py-3 text-[14px] font-semibold tracking-tight text-[#F7F3EC] no-underline shadow-[0_14px_30px_-12px_rgba(28,27,34,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_-8px_rgba(20,184,166,0.5),0_16px_34px_-12px_rgba(28,27,34,0.55)]"
                >
                  Explore our products
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll cue — circular arrow, bottom-left of the card */}
          <motion.a
            href="#shift"
            aria-label="Scroll to the next section"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute bottom-6 left-7 hidden h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 bg-white/70 text-stone-700 no-underline backdrop-blur-md transition-colors hover:bg-white md:flex"
          >
            <motion.svg
              animate={reduce ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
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
                className="absolute -bottom-2 left-0 w-full transition-transform duration-300 group-hover:scale-x-[1.03] sm:-bottom-3"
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
