"use client";

import { useState } from "react";

type Faq = {
  question: string;
  /** Optional: rows without an answer render as static closed rows (plus icon
      only) — used while a section's answers are still being written. */
  answer?: string;
};

/** Simple plus icon that morphs into a minus when open — the vertical bar
    collapses smoothly. */
function PlusMinus({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
        open
          ? "border-[#2EC4B6]/50 text-[#2EC4B6]"
          : "border-white/20 text-white/55 group-hover:border-[#2EC4B6]/40 group-hover:text-[#2EC4B6]"
      }`}
    >
      <span className="absolute h-[1.4px] w-[8px] rounded-full bg-current" />
      <span
        className={`absolute h-[8px] w-[1.4px] rounded-full bg-current transition-transform duration-300 ease-in-out ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const rowClass =
    "flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left";

  return (
    <div className="flex flex-col gap-1.5">
      {faqs.map((faq, index) => {
        const hasAnswer = Boolean(faq.answer);
        const isOpen = hasAnswer && openIndex === index;

        const label = (
          <span
            className={`text-[13.5px] font-semibold leading-5 transition-colors duration-200 ${
              isOpen ? "text-[#2EC4B6]" : "text-white"
            }`}
          >
            {faq.question}
          </span>
        );

        return (
          <div
            key={faq.question}
            className={`group rounded-xl border transition-colors duration-200 ${
              isOpen
                ? "border-[#2EC4B6]/40 bg-[#2EC4B6]/[0.06]"
                : "border-white/10 bg-white/[0.03] hover:border-[#2EC4B6]/25"
            }`}
          >
            {hasAnswer ? (
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className={rowClass}
              >
                {label}
                <PlusMinus open={isOpen} />
              </button>
            ) : (
              <div className={`${rowClass} cursor-default`}>
                {label}
                <PlusMinus open={false} />
              </div>
            )}

            {hasAnswer && (
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-4 pb-2.5 text-[13px] leading-5 text-white/65">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
