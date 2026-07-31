"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE } from "./chrome";

/* ---------------------------------------------------------------------------
 * The shift: “More conversations now happen digitally.”
 * Soft-white chapter. One left-side flow — text, timeline, statistics —
 * with a photo that softly fades toward the center, filling the right
 * side top-to-bottom instead of sitting in a hard-edged box.
 * ------------------------------------------------------------------------- */
export default function DigitalSection({
  reduce,
}: {
  reduce: boolean | null;
}) {
  return (
    <section className="relative flex flex-col overflow-hidden lg:min-h-[100svh]">
      {/* ambient wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 78% 30%, rgba(45,212,191,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative flex flex-1 flex-col"
      >
        {/* Photo — fills the right side top-to-bottom of the section and
            bleeds to the true viewport edge. No card: no radius, border,
            shadow, or margin. A wide, soft fade lets it drift toward the
            center instead of cutting the section into two obvious halves.
            object-position favors the standing man on his phone (not the
            image's literal right edge) while keeping the seated group in
            frame — an estimate worth a visual check. Desktop only; phones
            get a plain photo instead. */}
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <Image
            src="/convosatya-landing-assets/hero.png"
            alt="People using their phones in a city plaza"
            fill
            sizes="58vw"
            className="object-cover"
            style={{ objectPosition: "68% 42%" }}
          />
          <div className="absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-[#FAF7F1] via-[#FAF7F1]/52 to-transparent" />
        </div>

        {/* Left side — text, timeline, and statistics as one flow, capped
            to just under half width so it clears the photo's fade zone.
            Starts near the top of the section rather than centered, so
            "Why now" reads as the section's opening line, not a floating
            middle. */}
        <div className="relative z-10 mx-auto w-full max-w-[1220px] flex-1 px-5 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20">
          <div className="lg:max-w-[46%]">
            {/* Top group — label, heading, paragraph */}
            <div>
              <h2 className="text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-stone-900 sm:text-[3rem] lg:text-[3.25rem]">
                More conversations now happen{" "}
                <span className="text-teal-600">digitally</span>
                .
              </h2>

              <p className="mt-5 max-w-[560px] text-balance text-[17px] leading-[1.7] text-stone-600 sm:text-[18px]">
                People now connect, make decisions, and talk with AI through
                digital conversations.
              </p>

              {/* Mobile/tablet — plain full-width photo, no blend. Sits here
                  in the flow so phones read: text, image, timeline, stats. */}
              <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl lg:hidden">
                <Image
                  src="/convosatya-landing-assets/hero.png"
                  alt="People using their phones in a city plaza"
                  fill
                  sizes="100vw"
                  className="object-cover object-right"
                />
              </div>
            </div>

            {/* Middle group — timeline, generous fixed gap above it */}
            <div className="mt-12 lg:mt-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-400">
                How conversation is evolving
              </p>

              <div className="mt-5 flex flex-row items-center gap-1 py-3 sm:items-start sm:gap-6 sm:py-0">
                <Stage title="In person" description="Limited by place" />
                <StageArrow />
                <Stage title="Digital" description="Available anywhere" />
                <StageArrow />
                <Stage title="AI-assisted" description="Personalized support" />
              </div>
            </div>

            {/* Bottom group — statistics, same generous fixed gap */}
            <div className="mt-12 grid grid-cols-2 items-start gap-x-10 gap-y-6 lg:mt-16">
              <StatTile
                value="100B+"
                label="messages sent every day on WhatsApp alone"
                source={{
                  label: "Meta, via Backlinko",
                  href: "https://backlinko.com/whatsapp-users",
                }}
              />
              <StatTile
                value="2.4B"
                label="people now talk with AI tools every month"
                source={{
                  label: "DataReportal, 2026",
                  href: "https://datareportal.com/global-digital-overview",
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function StatTile({
  value,
  label,
  source,
}: {
  value: string;
  label: string;
  source: { label: string; href: string };
}) {
  return (
    <div className="border-l-2 border-teal-500/40 pl-3">
      <p className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
        {value}
      </p>
      <p className="mt-1.5 min-h-[2.5rem] text-base leading-5 text-stone-600">
        {label}
      </p>
      <p className="mt-1.5 text-[11px] text-stone-500 sm:text-xs">
        Source:{" "}
        <a
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-stone-300 underline-offset-2 transition-colors hover:text-teal-600"
        >
          {source.label}
        </a>
      </p>
    </div>
  );
}

function Stage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="min-w-0 flex-1 text-center sm:text-left">
      <p className="text-base font-semibold text-stone-800">{title}</p>
      <p className="mt-0.5 text-balance text-[11px] leading-4 text-stone-500 sm:mt-1 sm:max-w-[10rem] sm:text-sm sm:leading-5">
        {description}
      </p>
    </div>
  );
}

/* Small horizontal arrow between stages — same right-pointing arrow at
   every width now that the mobile row runs horizontally too. */
function StageArrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3 shrink-0 self-center text-teal-500 sm:mt-1 sm:h-4 sm:w-4 sm:self-start"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
