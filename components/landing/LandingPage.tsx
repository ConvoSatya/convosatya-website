"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "motion/react";

const ASSET = "/convosatya-landing-assets";

const MARQUEE = [
  "Human-centered",
  "Productivity",
  "Online safety",
  "Trust",
  "Clarity",
  "Calm intelligence",
  "Protective by design",
];

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const line = {
  hidden: { opacity: 0, y: 26, filter: "blur(12px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: 0.12 * i, ease: EASE },
  }),
};

export default function LandingPage() {
  const reduce = useReducedMotion();

  // Lighter hero on phones: skip parallax, continuous animation, and the
  // heavy decorative image layers so it loads fast and stays smooth.
  const [isMobile, setIsMobile] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    setReady(true);
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const lite = reduce || isMobile;
  const showDecor = ready && !isMobile;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 });
  const lx = useSpring(px, { stiffness: 130, damping: 26 });
  const ly = useSpring(py, { stiffness: 130, damping: 26 });
  const { scrollY } = useScroll();

  const bgX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const bgScroll = useTransform(scrollY, [0, 900], [0, 60]);
  const floatX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const floatY = useTransform(sy, [-0.5, 0.5], [-30, 30]);
  const floatScroll = useTransform(scrollY, [0, 900], [0, 150]);
  const humanX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const humanY = useTransform(sy, [-0.5, 0.5], [-12, 12]);
  const humanScroll = useTransform(scrollY, [0, 900], [0, 90]);
  const glowX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const glowY = useTransform(sy, [-0.5, 0.5], [14, -14]);

  function handleMove(e: React.MouseEvent) {
    if (reduce) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
    px.set(e.clientX);
    py.set(e.clientY);
  }

  return (
    <div className="bg-[#060509] text-[#F7F3EC]">
      <section
        onMouseMove={handleMove}
        className="relative flex min-h-[100svh] flex-col overflow-hidden"
      >
        {/* ===== Layer stack ===== */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {/* Aurora (desktop only — heavy blur) */}
          {showDecor && (
            <motion.div
              aria-hidden
              animate={reduce ? undefined : { rotate: [0, 360] }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/2 top-[34%] h-[130vmax] w-[130vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-[140px]"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(34,197,94,0.24), rgba(45,212,191,0.24), rgba(34,211,238,0.18), rgba(34,197,94,0.24))",
              }}
            />
          )}

          {/* Background */}
          <motion.div style={lite ? undefined : { y: bgScroll }} className="absolute inset-[-6%]">
            <motion.div style={lite ? undefined : { x: bgX, y: bgY }} className="absolute inset-0">
              <Image
                src={`${ASSET}/convosatya_hero_background.webp`}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Floating elements (desktop only) */}
          {showDecor && (
            <motion.div
              style={{ y: floatScroll }}
              className="absolute inset-[-8%] opacity-40"
            >
              <motion.div style={{ x: floatX, y: floatY }} className="absolute inset-0">
                <Image
                  src={`${ASSET}/hero-floating-elements.png`}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          )}

          {/* Human / device */}
          <motion.div
            style={lite ? undefined : { y: humanScroll }}
            className="absolute bottom-0 right-[-6%] top-0 w-[72%] opacity-60 md:w-[56%] md:opacity-90"
          >
            <motion.div style={lite ? undefined : { x: humanX, y: humanY }} className="absolute inset-0">
              <motion.div
                animate={lite ? undefined : { y: [0, -14, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={`${ASSET}/hero-human-device.png`}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 60vw"
                  className="object-contain object-bottom"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Soft protective glow (desktop only) */}
          {showDecor && (
            <motion.div
              aria-hidden
              style={{ x: glowX, y: glowY }}
              animate={reduce ? undefined : { opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-[-6%] mix-blend-screen"
            >
              <Image
                src={`${ASSET}/hero-glow-overlay.png`}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          )}

          {/* Color grade + vignette for legibility */}
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                "linear-gradient(120deg, rgba(34,197,94,0.12), transparent 45%, rgba(45,212,191,0.12))",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 56% at 50% 42%, rgba(6,5,9,0.66), transparent 72%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060509]/40 via-transparent to-[#060509]" />

          {/* Cursor protective light */}
          {showDecor && !reduce && (
            <motion.div style={{ x: lx, y: ly }} className="absolute left-0 top-0">
              <div
                className="h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[64px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(236,253,245,0.5), rgba(45,212,191,0.22) 38%, transparent 66%)",
                }}
              />
            </motion.div>
          )}
        </div>

        {/* Site navbar */}
        <Navbar />

        {/* ===== Hero text (centered, cinematic) ===== */}
        {/* Top padding ≈ navbar height so the centered content balances between
            the fixed navbar and the marquee (otherwise the navbar overlay makes
            it bottom-heavy). Slightly more on mobile for breathing room. */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-6 pt-24 sm:pt-16">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-balance text-[2.1rem] font-semibold leading-[1.08] tracking-tight [text-shadow:0_2px_50px_rgba(0,0,0,0.55)] sm:text-5xl md:text-[4rem]">
              <motion.span
                variants={line}
                custom={1}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                Making digital life safer,
              </motion.span>
              <motion.span
                variants={line}
                custom={2}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                smarter, and more meaningful
              </motion.span>
              <motion.span
                variants={line}
                custom={3}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                with{" "}
                <span className="bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-transparent">
                  human-centered AI
                </span>
                .
              </motion.span>
            </h1>

            <motion.p
              variants={line}
              custom={4}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/70"
            >
              Two AI products. One protects people from scams. One helps ideas
              grow through conversation.
            </motion.p>

            <motion.div
              variants={line}
              custom={5}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mt-11 flex flex-wrap items-center justify-center gap-6"
            >
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.015 }}
                whileTap={reduce ? undefined : { scale: 0.985 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <a
                  href="#products"
                  className="group relative inline-flex items-center rounded-full bg-[#F7F3EC] px-6 py-3 text-[14px] font-semibold tracking-tight text-[#0B1220] no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_10px_28px_-10px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_0_44px_-8px_rgba(45,212,191,0.55),0_14px_32px_-10px_rgba(0,0,0,0.6)]"
                >
                  Explore our products
                </a>
              </motion.div>
            </motion.div>

            {/* Part of — NVIDIA Inception Program + AWS */}
            <motion.div
              variants={line}
              custom={6}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mt-10 flex flex-col items-center gap-3"
            >
              <span className="text-[13px] tracking-[0.3em] text-white/40">
                part of
              </span>
              <div className="flex items-center gap-7">
                <a
                  href="https://www.nvidia.com/en-us/startups/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ConvoSatya is part of the NVIDIA Inception Program"
                  className="flex items-center opacity-95 transition-opacity duration-300 hover:opacity-100"
                >
                  <Image
                    src="/nvidia.png"
                    alt="NVIDIA Inception Program"
                    width={501}
                    height={217}
                    className="h-14 w-auto sm:h-16"
                  />
                </a>
                <span className="h-8 w-px bg-white/15" aria-hidden="true" />
                <a
                  href="https://startups.aws.com/showcase/startup-details/b4af80c2-d21f-4762-9d5b-612733592079"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ConvoSatya on AWS Startups"
                  className="group flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100"
                >
                  {/* Two clipped copies: white "aws" wordmark on top, original
                      orange smile on the bottom. Split sits in the gap between. */}
                  <span className="relative inline-block h-[34px] w-[51px]">
                    <Image
                      src={`${ASSET}/aws.png`}
                      alt="AWS"
                      fill
                      sizes="51px"
                      className="object-contain brightness-0 invert"
                      style={{ clipPath: "inset(0 0 41% 0)" }}
                    />
                    <Image
                      src={`${ASSET}/aws.png`}
                      alt=""
                      aria-hidden
                      fill
                      sizes="51px"
                      className="object-contain"
                      style={{ clipPath: "inset(59% 0 0 0)" }}
                    />
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ===== Kinetic mission marquee ===== */}
        <div className="relative z-10 overflow-hidden border-t border-white/[0.06] py-5">
          <motion.div
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-12 whitespace-nowrap pl-12 text-xs uppercase tracking-[0.32em] text-white/30"
          >
            {[...MARQUEE, ...MARQUEE].map((word, i) => (
              <span key={i} className="flex items-center gap-12">
                {word}
                <span className="text-teal-400/50">&#9679;</span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== Explore our products ===== */}
      <section className="relative px-6 py-16 sm:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(34,197,94,0.08), transparent 70%)",
          }}
        />
        <div id="products" className="relative mx-auto max-w-5xl">
          <div className="text-center">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-4 bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-xs uppercase tracking-[0.4em] text-transparent"
            >
              Our products
            </motion.p>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
              className="text-3xl font-semibold tracking-tight text-[#F7F3EC] sm:text-4xl"
            >
              Two products, one mission
            </motion.h2>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.24 }}
              className="mx-auto mt-4 max-w-2xl text-balance text-base leading-7 text-white/60"
            >
              One keeps you safe. One helps ideas evolve. You stay in control of
              your data.
            </motion.p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <ProductPanel
              reduce={reduce}
              delay={0}
              href="/products/faust"
              tag="Protect"
              name="FAUST"
              title="Conversational scam detection"
              desc="Real-time protection against scams that no longer look like scams — read right inside the conversation, as it happens."
              chips={["Real-time", "Conversational", "On your side"]}
              accent={{
                text: "#2dd4bf",
                border: "rgba(45,212,191,0.5)",
                glow: "radial-gradient(circle at 50% 0%, rgba(45,212,191,0.22), transparent 70%)",
                wash: "linear-gradient(160deg, rgba(45,212,191,0.10), transparent 60%)",
              }}
              motif={<FaustMotif reduce={reduce} />}
            />

            <ProductPanel
              reduce={reduce}
              delay={0.12}
              href="/products/osm"
              tag="Amplify"
              name="OSM"
              expansion="One-Man Social Media"
              title="Your private AI discussion feed"
              desc="Turn your documents and ideas into posts debated by a room of AI minds — kept entirely in your own Drive."
              chips={["Private", "In your Drive", "Multi-agent"]}
              accent={{
                text: "#d8b4fe",
                border: "rgba(217,70,239,0.5)",
                glow: "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.22), transparent 70%)",
                wash: "linear-gradient(160deg, rgba(217,70,239,0.10), transparent 60%)",
              }}
              motif={<OsmMotif reduce={reduce} />}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Product panel — a cinematic card matching the hero's depth + accent light.
 * Accent-colored bits use inline styles so each card can theme itself
 * (teal for FAUST, violet for OSM) without dynamic Tailwind class names.
 * ------------------------------------------------------------------------- */
type Accent = { text: string; border: string; glow: string; wash: string };

function ProductPanel({
  reduce,
  delay,
  href,
  tag,
  name,
  expansion,
  title,
  desc,
  chips,
  accent,
  motif,
}: {
  reduce: boolean | null;
  delay: number;
  href: string;
  tag: string;
  name: string;
  expansion?: string;
  title: string;
  desc: string;
  chips: string[];
  accent: Accent;
  motif: React.ReactNode;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      whileHover={reduce ? undefined : { y: -6 }}
    >
      <Link
        href={href}
        className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 no-underline backdrop-blur-md transition-colors duration-300"
      >
        {/* hover accent border */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 0 1px ${accent.border}` }}
        />
        {/* ambient accent glow, ignites on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-16 opacity-25 blur-xl transition-opacity duration-500 group-hover:opacity-80"
          style={{ background: accent.glow }}
        />

        {/* animated motif window */}
        <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/[0.06] bg-black/40">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: accent.wash }}
          />
          <div className="relative aspect-[24/9]">{motif}</div>
        </div>

        {/* tag + name */}
        <div className="relative flex items-center gap-3">
          <span
            className="rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em]"
            style={{ color: accent.text, borderColor: accent.border }}
          >
            {tag}
          </span>
          <span
            className="text-xs uppercase tracking-[0.3em]"
            style={{ color: accent.text }}
          >
            {name}
          </span>
          {expansion && (
            <span className="text-xs text-white/60">{expansion}</span>
          )}
        </div>

        <h3 className="relative mt-4 text-2xl font-semibold text-[#F7F3EC]">
          {title}
        </h3>
        <p className="relative mt-3 flex-1 text-sm leading-7 text-white/60">
          {desc}
        </p>

        {/* feature chips */}
        <div className="relative mt-4 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/55"
            >
              {chip}
            </span>
          ))}
        </div>

        <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#F7F3EC]">
          Learn about {name}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

/* FAUST — a live conversation being scanned, with a breathing shield-check. */
function FaustMotif({ reduce }: { reduce: boolean | null }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 110"
      className="absolute inset-0 h-full w-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="faustBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(45,212,191,0.45)" />
          <stop offset="1" stopColor="rgba(45,212,191,0)" />
        </linearGradient>
      </defs>

      {/* incoming message */}
      <rect x="22" y="20" width="104" height="30" rx="13" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
      <rect x="36" y="30" width="62" height="4" rx="2" fill="rgba(255,255,255,0.28)" />
      <rect x="36" y="38" width="40" height="4" rx="2" fill="rgba(255,255,255,0.15)" />

      {/* outgoing (accent) message */}
      <rect x="114" y="62" width="104" height="30" rx="13" fill="rgba(45,212,191,0.12)" stroke="rgba(45,212,191,0.4)" />
      <rect x="128" y="72" width="52" height="4" rx="2" fill="rgba(153,246,228,0.7)" />
      <rect x="128" y="80" width="34" height="4" rx="2" fill="rgba(153,246,228,0.4)" />

      {/* scanning beam */}
      <motion.g
        animate={reduce ? undefined : { y: [-6, 92, -6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity: 0.85 }}
      >
        <rect x="14" y="0" width="212" height="2" fill="rgba(45,212,191,0.8)" />
        <rect x="14" y="2" width="212" height="16" fill="url(#faustBeam)" />
      </motion.g>

      {/* shield + check, breathing */}
      <motion.g
        animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <path
          d="M204 12 l18 6 v11 c0 10 -8 15 -18 19 c-10 -4 -18 -9 -18 -19 v-11 z"
          fill="rgba(45,212,191,0.18)"
          stroke="rgba(45,212,191,0.85)"
          strokeWidth="1.5"
        />
        <path
          d="M197 28 l5 5 l10 -11"
          stroke="rgba(204,251,241,0.95)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

/* OSM — your post drops into a feed, and a room of AI agents talks back. */
function OsmMotif({ reduce }: { reduce: boolean | null }) {
  const comment = (i: number) =>
    reduce
      ? {}
      : {
          animate: { opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 0.9] },
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut" as const,
            times: [0, 0.12, 0.88, 1],
            delay: 0.6 + i * 0.7,
          },
          style: { transformBox: "fill-box" as const, transformOrigin: "left center" },
        };

  return (
    <svg
      aria-hidden
      viewBox="0 0 240 110"
      className="absolute inset-0 h-full w-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* your original post */}
      <rect x="24" y="12" width="152" height="38" rx="11" fill="rgba(255,255,255,0.05)" stroke="rgba(168,85,247,0.4)" />
      <circle cx="41" cy="26" r="7.5" fill="rgba(217,70,239,0.55)" />
      <rect x="55" y="21" width="44" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
      <rect x="55" y="29" width="28" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
      <rect x="36" y="40" width="128" height="4" rx="2" fill="rgba(216,180,254,0.45)" />

      {/* agent comment 1 (fuchsia) */}
      <motion.g {...comment(0)}>
        <circle cx="62" cy="64" r="6.5" fill="rgba(217,70,239,0.75)" />
        <rect x="75" y="55" width="121" height="19" rx="9.5" fill="rgba(168,85,247,0.12)" stroke="rgba(168,85,247,0.45)" />
        <rect x="85" y="63" width="74" height="4" rx="2" fill="rgba(233,213,255,0.65)" />
      </motion.g>

      {/* agent comment 2 (violet) */}
      <motion.g {...comment(1)}>
        <circle cx="74" cy="92" r="6.5" fill="rgba(139,92,246,0.8)" />
        <rect x="87" y="83" width="109" height="19" rx="9.5" fill="rgba(217,70,239,0.1)" stroke="rgba(217,70,239,0.45)" />
        <rect x="97" y="91" width="58" height="4" rx="2" fill="rgba(245,208,254,0.65)" />
      </motion.g>
    </svg>
  );
}
