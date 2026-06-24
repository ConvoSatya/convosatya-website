"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Faq = {
  question: string;
  answer: string;
};

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function renderItem(faq: Faq, index: number) {
    const isOpen = openIndex === index;
    return (
      <div
        key={faq.question}
        className="rounded-2xl border border-white/10 bg-white/[0.04]"
      >
        <button
          type="button"
          onClick={() => setOpenIndex(isOpen ? null : index)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-4 p-6 text-left"
        >
          <h2 className="text-[18px] font-semibold leading-7 text-white">
            {faq.question}
          </h2>
          <ChevronDown
            size={20}
            className={`shrink-0 text-white/50 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="px-6 pb-6 text-[15px] leading-7 text-white/70">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const leftColumn = faqs.filter((_, index) => index % 2 === 0);
  const rightColumn = faqs.filter((_, index) => index % 2 === 1);

  return (
    <>
      {/* Single stacked column on mobile */}
      <div className="flex flex-col gap-4 md:hidden">
        {faqs.map((faq, index) => renderItem(faq, index))}
      </div>

      {/* Two independent columns on desktop so an expanded card in one
          column never stretches the row height of its sibling. */}
      <div className="hidden gap-4 md:flex">
        <div className="flex flex-1 flex-col gap-4">
          {leftColumn.map((faq) => renderItem(faq, faqs.indexOf(faq)))}
        </div>
        <div className="flex flex-1 flex-col gap-4">
          {rightColumn.map((faq) => renderItem(faq, faqs.indexOf(faq)))}
        </div>
      </div>
    </>
  );
}
