"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { EASE, Eyebrow } from "./chrome";

/* ---------------------------------------------------------------------------
 * The products.
 * ------------------------------------------------------------------------- */
export default function ProductsSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="relative overflow-hidden px-6 pb-28 pt-8 sm:px-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(45,212,191,0.08), transparent 70%)",
        }}
        aria-hidden
      />

      <div id="products" className="relative mx-auto max-w-5xl scroll-mt-28">
        <div className="text-center">
          <Eyebrow label="The products" reduce={reduce} tone="light" className="justify-center" />
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
            className="mt-8 text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-[2.6rem] sm:leading-[1.15]"
          >
            Two products. One belief:
            <span className="mt-1 block bg-gradient-to-r from-green-600 via-teal-500 to-purple-500 bg-clip-text text-transparent">
              digital conversations should work for people.
            </span>
          </motion.h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <ProductPanel
            reduce={reduce}
            delay={0}
            href="/products/faust"
            tag="Protect"
            name="FAUST"
            title="For conversations that need protection."
            desc="Real-time protection against scams that no longer look like scams — read right inside the conversation, as it happens."
            chips={["Real-time", "Conversational", "On your side"]}
            accent={{
              text: "#0d9488",
              border: "rgba(13,148,136,0.45)",
              glow: "radial-gradient(circle at 50% 0%, rgba(45,212,191,0.18), transparent 70%)",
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
            title="For ideas that need conversation."
            desc="Turn your documents and ideas into posts debated by a room of AI minds — kept entirely in your own Drive."
            chips={["Private", "In your Drive", "Multi-agent"]}
            accent={{
              text: "#9333ea",
              border: "rgba(147,51,234,0.4)",
              glow: "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.16), transparent 70%)",
              wash: "linear-gradient(160deg, rgba(217,70,239,0.10), transparent 60%)",
            }}
            motif={<OsmMotif reduce={reduce} />}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Product panel — a light card with a dark “screen” motif window.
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
        className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-stone-200/90 bg-white p-6 no-underline shadow-[0_24px_60px_-32px_rgba(28,27,34,0.3)] transition-shadow duration-300 hover:shadow-[0_28px_70px_-30px_rgba(28,27,34,0.4)]"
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
          className="pointer-events-none absolute -inset-16 opacity-20 blur-xl transition-opacity duration-500 group-hover:opacity-60"
          style={{ background: accent.glow }}
        />

        {/* animated motif window — a dark “screen” inside the light card */}
        <div className="relative mb-5 overflow-hidden rounded-2xl border border-stone-200 bg-[#0B0B10]">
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
            <span className="text-xs text-stone-400">{expansion}</span>
          )}
        </div>

        <h3 className="relative mt-4 text-balance text-2xl font-semibold text-stone-900">
          {title}
        </h3>
        <p className="relative mt-3 flex-1 text-sm leading-7 text-stone-500">
          {desc}
        </p>

        {/* feature chips */}
        <div className="relative mt-4 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs text-stone-500"
            >
              {chip}
            </span>
          ))}
        </div>

        <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-medium text-stone-900">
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
