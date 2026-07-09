"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE } from "./chrome";

/* ---------------------------------------------------------------------------
 * The shift: “More conversations now happen digitally.”
 * Soft-white chapter. Copy + headline stat on the left, a parallax stack of
 * digital-surface cards on the right, and a cited “average day” comparison.
 * ------------------------------------------------------------------------- */
export default function DigitalSection({
  reduce,
  lite,
}: {
  reduce: boolean | null;
  lite: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const slowY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const midY = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const fastY = useTransform(scrollYProgress, [0, 1], [140, -140]);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32">
      {/* ambient wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 78% 30%, rgba(45,212,191,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy */}
        <div>
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-stone-900 sm:text-[2.75rem]"
          >
            More conversations now happen{" "}
            <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
              digitally
            </span>
            .
          </motion.h2>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="mt-10 border-l-2 border-teal-500/40 pl-6"
          >
            <p className="text-5xl font-semibold tracking-tight text-stone-900 sm:text-6xl">
              6.1B
              <span className="ml-3 align-middle text-base font-normal text-stone-500">
                people are online
              </span>
            </p>
            <p className="mt-2 text-[12px] text-stone-400">
              73.8% of humanity ·{" "}
              <a
                href="https://datareportal.com/global-digital-overview"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 underline decoration-stone-300 underline-offset-2 transition-colors hover:text-teal-600"
              >
                DataReportal, 2026
              </a>
            </p>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.28 }}
            className="mt-8 max-w-md text-balance text-lg leading-8 text-stone-500"
          >
            Digital spaces are where we{" "}
            <span className="font-medium text-stone-800">talk</span>,{" "}
            <span className="font-medium text-stone-800">decide</span>,{" "}
            <span className="font-medium text-stone-800">learn</span>,{" "}
            <span className="font-medium text-stone-800">trust</span>, and{" "}
            <span className="font-medium text-stone-800">create</span>.
          </motion.p>
        </div>

        {/* Parallax stack of digital surfaces — hidden on small screens
            where it would only add scroll length */}
        <div className="relative mx-auto hidden h-[420px] w-full max-w-md sm:h-[460px] lg:block" aria-hidden>
          {/* faint grid behind the stack */}
          <div
            className="absolute inset-0 rounded-[2rem]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(28,27,34,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(28,27,34,0.06) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent 80%)",
            }}
          />

          {/* Card 1 — a chat thread */}
          <motion.div
            style={lite ? undefined : { y: slowY }}
            className="absolute left-0 top-6 w-[62%] -rotate-3"
          >
            <PaperCard>
              <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5">
                <span className="h-6 w-6 rounded-full bg-stone-200" />
                <span className="h-1.5 w-16 rounded-full bg-stone-300" />
              </div>
              <div className="mt-3 space-y-2.5">
                <div className="w-fit max-w-[80%] rounded-xl rounded-bl-sm bg-stone-100 px-3 py-2">
                  <div className="h-1.5 w-24 rounded-full bg-stone-300" />
                  <div className="mt-1.5 h-1.5 w-14 rounded-full bg-stone-200" />
                </div>
                <div className="ml-auto w-fit max-w-[80%] rounded-xl rounded-br-sm bg-teal-500/15 px-3 py-2">
                  <div className="h-1.5 w-20 rounded-full bg-teal-600/50" />
                </div>
                <div className="w-fit rounded-xl rounded-bl-sm bg-stone-100 px-3 py-2">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="hero-typing-dot h-1 w-1 rounded-full bg-stone-400"
                        style={{ animationDelay: `${i * 0.22}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </PaperCard>
          </motion.div>

          {/* Card 2 — inbox / documents */}
          <motion.div
            style={lite ? undefined : { y: midY }}
            className="absolute right-0 top-[34%] w-[58%] rotate-2"
          >
            <PaperCard>
              {[0.9, 0.65, 0.8].map((w, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2.5 py-2 ${i > 0 ? "border-t border-stone-100" : ""}`}
                >
                  <span
                    className={`h-5 w-5 shrink-0 rounded-md ${i === 1 ? "bg-green-500/25" : "bg-stone-200"}`}
                  />
                  <div className="flex-1">
                    <div
                      className="h-1.5 rounded-full bg-stone-300"
                      style={{ width: `${w * 100}%` }}
                    />
                    <div
                      className="mt-1.5 h-1 rounded-full bg-stone-200"
                      style={{ width: `${w * 62}%` }}
                    />
                  </div>
                </div>
              ))}
            </PaperCard>
          </motion.div>

          {/* Card 3 — an AI agent replying */}
          <motion.div
            style={lite ? undefined : { y: fastY }}
            className="absolute bottom-2 left-[10%] w-[56%] -rotate-1"
          >
            <PaperCard accent>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-green-500/30 to-teal-500/30">
                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                </span>
                <span className="rounded-full border border-teal-500/30 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-teal-700/80">
                  AI agent
                </span>
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-stone-300" />
                <div className="h-1.5 w-[76%] rounded-full bg-stone-300" />
                <div className="h-1.5 w-[52%] rounded-full bg-stone-200" />
              </div>
            </PaperCard>
          </motion.div>
        </div>
      </div>

      {/* ===== An average day, in conversation — cited comparison ===== */}
      <div className="relative mx-auto mt-20 max-w-6xl sm:mt-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(28,27,34,0.25)] sm:p-9"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-stone-400">
            An average day, in conversation
          </p>

          {/* Online vs in-person bars — the proportions tell the story */}
          <div className="mt-7 space-y-6">
            <ComparisonBar
              reduce={lite ? true : reduce}
              label="Time spent online"
              value="4 hrs 45 min / day"
              fraction={1}
              gradient="linear-gradient(90deg, #16a34a, #14b8a6)"
              source={{
                label: "DataReportal, 2026",
                href: "https://datareportal.com/global-digital-overview",
              }}
            />
            <ComparisonBar
              reduce={lite ? true : reduce}
              label="Time spent socializing in person"
              value="35 min / day"
              fraction={0.123}
              gradient="linear-gradient(90deg, #a8a29e, #d6d3d1)"
              source={{
                label: "U.S. Bureau of Labor Statistics, 2025",
                href: "https://www.bls.gov/news.release/atus.nr0.htm",
              }}
            />
          </div>

          {/* Supporting stats */}
          <div className="mt-9 grid gap-4 border-t border-stone-100 pt-8 sm:grid-cols-2">
            <StatTile
              reduce={reduce}
              delay={0.1}
              value="100B+"
              label="messages sent every day on WhatsApp alone"
              source={{
                label: "Meta, via Backlinko",
                href: "https://backlinko.com/whatsapp-users",
              }}
            />
            <StatTile
              reduce={reduce}
              delay={0.2}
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
    </section>
  );
}

function ComparisonBar({
  reduce,
  label,
  value,
  fraction,
  gradient,
  source,
}: {
  reduce: boolean | null;
  label: string;
  value: string;
  fraction: number;
  gradient: string;
  source: { label: string; href: string };
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-sm font-medium text-stone-700">{label}</span>
        <span className="text-sm font-semibold tabular-nums text-stone-900">
          {value}
        </span>
      </div>
      <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-stone-100">
        <motion.div
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          className="h-full origin-left rounded-full"
          style={{ width: `${fraction * 100}%`, background: gradient }}
        />
      </div>
      <p className="mt-1.5 text-[11px] text-stone-400">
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

function StatTile({
  reduce,
  delay,
  value,
  label,
  source,
}: {
  reduce: boolean | null;
  delay: number;
  value: string;
  label: string;
  source: { label: string; href: string };
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className="rounded-2xl bg-stone-50 px-5 py-4"
    >
      <p className="text-3xl font-semibold tracking-tight text-stone-900">
        {value}
      </p>
      <p className="mt-1 text-sm leading-6 text-stone-500">{label}</p>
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
    </motion.div>
  );
}

function PaperCard({
  children,
  accent = false,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 shadow-[0_24px_50px_-24px_rgba(28,27,34,0.35)] ${
        accent
          ? "border-teal-500/25 bg-gradient-to-br from-white to-teal-50"
          : "border-stone-200/80 bg-white"
      }`}
    >
      {children}
    </div>
  );
}
