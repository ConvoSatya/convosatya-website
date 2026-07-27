"use client";

import { motion } from "motion/react";
import { EASE } from "./chrome";

/* ---------------------------------------------------------------------------
 * The shift: “More conversations now happen digitally.”
 * Soft-white chapter. Copy + headline stat, and a cited “average day”
 * comparison.
 * ------------------------------------------------------------------------- */
export default function DigitalSection({
  reduce,
}: {
  reduce: boolean | null;
}) {
  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-8 sm:py-16 lg:py-20">
      {/* ambient wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 78% 30%, rgba(45,212,191,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1220px]">
        {/* Heading — its own fade-in */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2 className="text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-stone-900 sm:text-[2.75rem]">
            More conversations now happen{" "}
            <span className="text-teal-600">digitally</span>
            .
          </h2>
        </motion.div>

        {/* Structural row: timeline (wider, left) beside the statistics
            (right) on desktop. Stacks — timeline first — below lg. */}
        <div className="mt-10 grid grid-cols-1 gap-y-12 sm:gap-y-14 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-x-16 lg:gap-y-0">
          {/* Timeline — no longer capped at max-w-xl, fills its column */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-400">
              How conversation is evolving
            </p>

            <div className="relative mt-5 grid grid-cols-3 gap-2">
              <div
                aria-hidden
                className="absolute left-[14%] right-[14%] top-5 h-px bg-gradient-to-r from-stone-200 via-teal-300 to-teal-500"
              />

              <ConversationStage
                number="01"
                title="In person"
                description="Limited by place"
              />

              <ConversationStage
                number="02"
                title="Digital"
                description="Available anywhere"
                active
              />

              <ConversationStage
                number="03"
                title="AI-assisted"
                description="Personalized support"
                active
              />
            </div>
          </motion.div>

          {/* Statistics — right. lg:pt nudges the tiles down to align
              their top with the timeline circles, not its caption label. */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:pt-[34px]"
          >
            <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-2">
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
          </motion.div>
        </div>
      </div>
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
    <div className="border-l-2 border-teal-500/40 pl-4 sm:pl-6">
      <p className="text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
        {value}
      </p>
      <p className="mt-2 text-base leading-6 text-stone-500">{label}</p>
      <p className="mt-2 text-[11px] text-stone-400">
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

function ConversationStage({
  number,
  title,
  description,
  active = false,
}: {
  number: string;
  title: string;
  description: string;
  active?: boolean;
}) {
  return (
    <div className="relative z-10">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full border text-[10px] font-semibold tracking-wider ${
          active
            ? "border-teal-500/30 bg-teal-50 text-teal-700"
            : "border-stone-200 bg-[#FAF7F1] text-stone-400"
        }`}
      >
        {number}
      </div>

      <p className="mt-3 text-sm font-semibold text-stone-800">{title}</p>

      <p className="mt-1 max-w-[8rem] text-xs leading-5 text-stone-400">
        {description}
      </p>
    </div>
  );
}
