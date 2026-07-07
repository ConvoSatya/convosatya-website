"use client";

import { motion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ---------------------------------------------------------------------------
 * Section chrome — eyebrow label shared across chapters
 * ------------------------------------------------------------------------- */
export function Eyebrow({
  label,
  reduce,
  tone = "dark",
  className = "",
}: {
  label: string;
  reduce: boolean | null;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <motion.p
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.42em] ${
        tone === "light" ? "text-stone-400" : "text-white/35"
      } ${className}`}
    >
      <span
        className={`h-px w-8 ${tone === "light" ? "bg-stone-300" : "bg-white/15"}`}
        aria-hidden
      />
      {label}
      <span
        className={`h-px w-8 ${tone === "light" ? "bg-stone-300" : "bg-white/15"}`}
        aria-hidden
      />
    </motion.p>
  );
}
