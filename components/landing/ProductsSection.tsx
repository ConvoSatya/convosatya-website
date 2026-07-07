"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { EASE } from "./chrome";

/* ---------------------------------------------------------------------------
 * The products — large editorial cards: media panel on one side,
 * copy + a single pill CTA on the other, alternating left/right.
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

      <div id="products" className="relative mx-auto max-w-5xl">
        <div className="text-center">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-[2.6rem] sm:leading-[1.15]"
          >
            Two products. One belief:
            <span className="mt-1 block bg-gradient-to-r from-green-600 via-teal-500 to-purple-500 bg-clip-text text-transparent">
              digital conversations should work for people.
            </span>
          </motion.h2>
        </div>

        <div className="mt-14 flex flex-col gap-8">
          <ProductCard
            reduce={reduce}
            href="/products/faust"
            name="FAUST"
            title="For conversations that need protection."
            desc="Real-time protection against scams that no longer look like scams — read right inside the conversation, as it happens."
            cta="Check out FAUST"
            accentText="#0d9488"
            button="bg-teal-600 hover:bg-teal-700"
            panelBg="#07100E"
            panelGlow="radial-gradient(ellipse 80% 80% at 50% 20%, rgba(45,212,191,0.18), transparent 70%)"
            media={<FaustMotif reduce={reduce} />}
          />

          <ProductCard
            reduce={reduce}
            flip
            href="/products/osm"
            name="OSM"
            expansion="One-Man Social Media"
            title="For ideas that need conversation."
            desc="Turn your documents and ideas into posts debated by a room of AI minds — kept entirely in your own Drive."
            cta="Check out OSM"
            accentText="#9333ea"
            button="bg-purple-600 hover:bg-purple-700"
            panelBg="#0D0913"
            panelGlow="radial-gradient(ellipse 80% 80% at 50% 20%, rgba(168,85,247,0.2), transparent 70%)"
            media={<OsmMotif reduce={reduce} />}
          />
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  reduce,
  flip = false,
  href,
  name,
  expansion,
  title,
  desc,
  cta,
  accentText,
  button,
  panelBg,
  panelGlow,
  media,
}: {
  reduce: boolean | null;
  flip?: boolean;
  href: string;
  name: string;
  expansion?: string;
  title: string;
  desc: string;
  cta: string;
  accentText: string;
  button: string;
  panelBg: string;
  panelGlow: string;
  media: React.ReactNode;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-[0_28px_70px_-36px_rgba(28,27,34,0.35)]"
    >
      <div className="grid md:grid-cols-2">
        {/* Media panel — a living product vignette */}
        <div
          className={`relative min-h-[240px] sm:min-h-[300px] ${flip ? "md:order-2" : ""}`}
          style={{ background: panelBg }}
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: panelGlow }}
          />
          <div className="absolute inset-[6%]">{media}</div>
        </div>

        {/* Copy */}
        <div className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-14">
          <div className="flex items-baseline gap-3">
            <span
              className="text-sm font-semibold uppercase tracking-[0.3em]"
              style={{ color: accentText }}
            >
              {name}
            </span>
            {expansion && (
              <span className="text-xs text-stone-400">{expansion}</span>
            )}
          </div>

          <h3 className="mt-4 text-balance text-2xl font-semibold leading-snug tracking-tight text-stone-900 sm:text-[2rem]">
            {title}
          </h3>

          <p className="mt-4 max-w-md text-[15px] leading-7 text-stone-500">
            {desc}
          </p>

          <Link
            href={href}
            className={`mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-[0_10px_24px_-10px_rgba(28,27,34,0.5)] transition-all duration-300 hover:-translate-y-0.5 ${button}`}
          >
            {cta}
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </Link>
        </div>
      </div>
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
