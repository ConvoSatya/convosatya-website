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
    <section className="relative overflow-hidden px-6 pb-28 pt-6 sm:px-8 sm:pt-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(45,212,191,0.08), transparent 70%)",
        }}
        aria-hidden
      />

      <div id="products" className="relative mx-auto max-w-5xl">
        <div className="flex flex-col gap-10 sm:gap-16">
          <ProductPanel
            reduce={reduce}
            mediaSide="left"
            label="FAUST"
            heading="For conversations that need protection."
            desc="FAUST helps people recognize scams by understanding the full conversation, not just one message."
            ctaLabel="Explore FAUST"
            ctaHref="/products/faust"
            demoLabel="FAUST demo"
            accentClass="text-teal-600"
            playIconClass="text-teal-300"
            demoLabelClass="text-teal-300/80"
            buttonClass="bg-teal-600 hover:bg-teal-700"
            panelBg="#07100E"
            panelGlow="radial-gradient(ellipse 80% 80% at 50% 20%, rgba(45,212,191,0.18), transparent 70%)"
          />

          <ProductPanel
            reduce={reduce}
            mediaSide="right"
            label="OSM"
            expansion="(One-Man Social Media)"
            heading="Your own social media. Just for you."
            desc={
              <>
                Post what&rsquo;s on your mind and watch AI agents discuss,
                question, agree, and respond - all inside your own private
                space.
              </>
            }
            ctaLabel="Try OSM"
            ctaHref="/products/osm"
            demoLabel="OSM demo"
            accentClass="text-purple-600"
            playIconClass="text-purple-300"
            demoLabelClass="text-purple-300/80"
            buttonClass="bg-purple-600 hover:bg-purple-700"
            panelBg="#0D0913"
            panelGlow="radial-gradient(ellipse 80% 80% at 50% 20%, rgba(168,85,247,0.2), transparent 70%)"
          />
        </div>
      </div>
    </section>
  );
}

/* Shared product panel — one layout for FAUST and OSM so padding, height,
 * alignment, typography, and button placement stay identical between them;
 * only copy, accent color, and media side differ. `mediaSide` places the
 * demo placeholder left (FAUST) or right (OSM) on desktop via explicit
 * grid column/row placement, while the mobile order stays fixed regardless
 * of side: label, heading, description, demo placeholder, CTA.
 *
 * The demo placeholder always keeps a true 16:9 box (`aspect-video`) so a
 * real video can drop in later without any layout change — on phones that
 * box IS the full-width placeholder; on desktop the surrounding panel
 * stretches to match the copy column's height and the 16:9 box centers
 * inside it, so the ratio never stretches or crops. */
function ProductPanel({
  reduce,
  mediaSide,
  label,
  expansion,
  heading,
  desc,
  ctaLabel,
  ctaHref,
  demoLabel,
  accentClass,
  playIconClass,
  demoLabelClass,
  buttonClass,
  panelBg,
  panelGlow,
}: {
  reduce: boolean | null;
  mediaSide: "left" | "right";
  label: string;
  expansion?: string;
  heading: string;
  desc: React.ReactNode;
  ctaLabel: string;
  ctaHref: string;
  demoLabel: string;
  accentClass: string;
  playIconClass: string;
  demoLabelClass: string;
  buttonClass: string;
  panelBg: string;
  panelGlow: string;
}) {
  const textCol = mediaSide === "left" ? "md:col-start-2" : "md:col-start-1";
  const mediaCol = mediaSide === "left" ? "md:col-start-1" : "md:col-start-2";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-[0_28px_70px_-36px_rgba(28,27,34,0.35)]"
    >
      <div className="flex flex-col md:grid md:grid-cols-2 md:items-stretch">
        <div
          className={`flex items-baseline gap-3 px-6 pt-8 sm:px-8 sm:pt-10 md:row-start-1 md:px-12 md:pt-12 lg:px-14 lg:pt-14 ${textCol}`}
        >
          <span
            className={`text-sm font-semibold uppercase tracking-[0.3em] ${accentClass}`}
          >
            {label}
          </span>
          {expansion && (
            <span className="text-xs text-stone-400">{expansion}</span>
          )}
        </div>

        <h3
          className={`px-6 mt-4 text-balance text-2xl font-semibold leading-snug tracking-tight text-stone-900 sm:px-8 sm:text-[2rem] md:row-start-2 md:px-12 lg:px-14 ${textCol}`}
        >
          {heading}
        </h3>

        <p
          className={`px-6 mt-4 max-w-md text-[15px] leading-7 text-stone-500 sm:px-8 md:row-start-3 md:px-12 lg:px-14 ${textCol}`}
        >
          {desc}
        </p>

        {/* Demo placeholder — full-width 16:9 on phones; on desktop the
            panel matches the copy column's height and the 16:9 box
            centers inside it. */}
        <div
          className={`relative mt-6 overflow-hidden md:row-start-1 md:row-span-4 md:mt-0 ${mediaCol}`}
          style={{ background: panelBg }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: panelGlow }}
          />
          <button
            type="button"
            aria-label={`Play ${demoLabel}`}
            className="group relative flex w-full items-center justify-center md:h-full md:p-8 lg:p-10"
          >
            <span className="relative flex aspect-video w-full flex-col items-center justify-center gap-3 md:max-w-md">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:h-[72px] sm:w-[72px]">
                <svg
                  viewBox="0 0 24 24"
                  className={`ml-1 h-6 w-6 sm:h-7 sm:w-7 ${playIconClass}`}
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span
                className={`text-xs font-semibold uppercase tracking-[0.25em] ${demoLabelClass}`}
              >
                {demoLabel}
              </span>
            </span>
          </button>
        </div>

        <div
          className={`px-6 mt-6 pb-8 sm:px-8 sm:pb-10 md:row-start-4 md:px-12 md:pb-12 lg:px-14 lg:pb-14 ${textCol}`}
        >
          <Link
            href={ctaHref}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-[0_10px_24px_-10px_rgba(28,27,34,0.5)] transition-all duration-300 hover:-translate-y-0.5 ${buttonClass}`}
          >
            {ctaLabel} <span aria-hidden>↗</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
