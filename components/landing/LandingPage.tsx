"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import { useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { EASE, Eyebrow } from "./chrome";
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
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Hero: “The world is always talking.”
 * An editorial cream card inset on the dark frame — photo on the right,
 * copy on the left, live conversation chips floating over the image.
 * ------------------------------------------------------------------------- */

function PartnersRow({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <span className="text-[11px] uppercase tracking-[0.3em] text-stone-400">
        part of
      </span>
      <Image
        src="/nvidia.png"
        alt="NVIDIA Inception Program"
        width={501}
        height={217}
        className="h-10 w-auto opacity-90 sm:h-11"
      />
      <span className="h-6 w-px bg-stone-300" aria-hidden />
      <a
        href="https://startups.aws.com/showcase/startup-details/b4af80c2-d21f-4762-9d5b-612733592079"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ConvoSatya on AWS Startups"
        className="opacity-80 transition-opacity hover:opacity-100"
      >
        <Image
          src={`${ASSET}/aws.png`}
          alt="AWS Startups"
          width={51}
          height={34}
          className="h-7 w-auto"
        />
      </a>
    </div>
  );
}

/* Floating “live conversation” chips over the hero image */
function HeroChips({
  lite,
  chipX,
  chipY,
}: {
  lite: boolean;
  chipX: ReturnType<typeof useTransform<number, number>>;
  chipY: ReturnType<typeof useTransform<number, number>>;
}) {
  const chipShell =
    "pointer-events-none absolute flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/85 px-3.5 py-2 shadow-[0_12px_30px_-12px_rgba(28,27,34,0.45)] backdrop-blur-md";
  return (
    <motion.div
      style={lite ? undefined : { x: chipX, y: chipY }}
      className="absolute inset-0"
      aria-hidden
    >
      {/* FAUST nod — safety status */}
      <motion.div
        animate={lite ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className={`${chipShell} left-[8%] top-[16%]`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="rgba(13,148,136,0.15)" stroke="#0d9488" strokeWidth="1.8">
          <path d="M12 3l7 2.5v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10v-5z" />
          <path d="M9 12l2 2 4-4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs font-medium text-teal-800">
          Protected in real time
        </span>
      </motion.div>

      {/* OSM nod — agents replying */}
      <motion.div
        animate={lite ? undefined : { y: [0, -11, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className={`${chipShell} bottom-[18%] right-[6%]`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
        <span className="text-xs font-medium text-purple-800">
          3 AI minds replying
        </span>
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="hero-typing-dot h-1 w-1 rounded-full bg-purple-400"
              style={{ animationDelay: `${i * 0.22}s` }}
            />
          ))}
        </span>
      </motion.div>

      {/* voice note */}
      <motion.div
        animate={lite ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className={`${chipShell} right-[12%] top-[10%] hidden lg:flex`}
      >
        <span className="h-4 w-4 rounded-full bg-stone-300" />
        <span className="flex items-center gap-[3px]">
          {[7, 12, 5, 14, 9, 11, 4, 9].map((h, i) => (
            <span
              key={i}
              className="w-[2.5px] rounded-full bg-stone-500/70"
              style={{ height: h }}
            />
          ))}
        </span>
      </motion.div>
    </motion.div>
  );
}

function HeroSection({
  reduce,
  lite,
}: {
  reduce: boolean | null;
  lite: boolean;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 50, damping: 18, mass: 0.8 });
  const { scrollY } = useScroll();

  const imgY = useTransform(scrollY, [0, 800], [0, 46]);
  const chipX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const chipY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  function handleMove(e: React.MouseEvent) {
    if (lite) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  }

  return (
    <section
      onMouseMove={handleMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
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
              <Image
                src={`${ASSET}/hero-editorial.jpg`}
                alt="A person mid-conversation"
                fill
                priority
                sizes="(max-width: 767px) 92vw, 58vw"
                className="object-cover object-center"
              />
            </motion.div>
            {/* cream blend so the photo melts into the card (desktop only) */}
            <div className="absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-[#F5EFE6] via-[#F5EFE6]/60 to-transparent md:block" />
            <div className="absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-[#F5EFE6]/70 to-transparent md:block" />
            <div className="hidden md:block">
              <HeroChips lite={lite} chipX={chipX} chipY={chipY} />
            </div>
            {/* mobile chip */}
            <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/85 px-3.5 py-2 shadow-lg backdrop-blur-md md:hidden">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="rgba(13,148,136,0.15)" stroke="#0d9488" strokeWidth="1.8" aria-hidden>
                <path d="M12 3l7 2.5v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10v-5z" />
                <path d="M9 12l2 2 4-4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-medium text-teal-800">
                Protected in real time
              </span>
            </div>
          </div>

          {/* Copy */}
          <div className="relative z-10 flex flex-1 flex-col justify-center px-7 py-14 sm:px-12 md:max-w-[52%] lg:px-16">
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
              Billions of conversations happen every day — across families,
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
              <a
                href="#thesis"
                className="text-sm text-stone-500 no-underline underline-offset-4 transition-colors hover:text-stone-900 hover:underline"
              >
                Read our thesis →
              </a>
            </motion.div>

            {/* Partners — inline on smaller screens */}
            <motion.div
              variants={rise}
              custom={6}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mt-10 lg:hidden"
            >
              <PartnersRow />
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

          {/* Partners — bottom-right on large screens */}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="absolute bottom-7 right-9 hidden lg:block"
          >
            <PartnersRow />
          </motion.div>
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
    <section id="thesis" className="relative overflow-hidden px-6 pb-20 pt-24 sm:pb-24 sm:pt-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 40%, rgba(34,197,94,0.08), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Eyebrow label="Our thesis" reduce={reduce} tone="light" className="justify-center" />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="mt-10 text-xl font-medium tracking-tight text-stone-400 sm:text-2xl"
        >
          We are not just building AI tools.
        </motion.p>

        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="mt-5 text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-stone-900 sm:text-6xl"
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
                <linearGradient id="underlineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#16a34a" />
                  <stop offset="1" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
              <motion.path
                d="M6 11 C 62 4, 168 3, 234 9"
                stroke="url(#underlineGrad)"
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
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
          className="mx-auto mt-10 max-w-2xl text-balance text-lg leading-8 text-stone-500"
        >
          ConvoSatya builds human-centered AI products for conversations that
          protect people, deepen thinking, and keep users in control.
        </motion.p>
      </div>
    </section>
  );
}
