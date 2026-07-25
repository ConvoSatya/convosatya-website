"use client";

import { useState } from "react";
import FaqAccordion from "./FaqAccordion";

type Faq = { question: string; answer?: string };
type Section = { title: string; subtitle: string; faqs: Faq[] };

const FAUST_ACCENT = "#2EC4B6";
const OSM_ACCENT = "#f08040"; // matches the OSM setup wizard / blog accent

/** Single-column FAQ body with a FAUST/OSM segmented selector, used on every
    screen size. Only one product's questions render at a time — a two-column
    side-by-side layout felt crowded, and most visitors only care about one
    product anyway. */
export default function FaqSections({
  faust,
  osm,
}: {
  faust: Section;
  osm: Section;
}) {
  const [active, setActive] = useState<"faust" | "osm">("faust");
  const section = active === "faust" ? faust : osm;

  return (
    // Narrower column (was 900px) so short questions don't leave a huge gap
    // before the +/- icon on the right — the row itself is simply less wide.
    <div className="mx-auto w-full max-w-[640px]">
      <div
        role="tablist"
        aria-label="Choose a product's FAQ"
        className="mx-auto mb-5 flex w-full max-w-[300px] gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={active === "faust"}
          onClick={() => setActive("faust")}
          className="flex-1 rounded-full py-2.5 text-[13.5px] font-semibold transition-all duration-200"
          style={
            active === "faust"
              ? { backgroundColor: `${FAUST_ACCENT}26`, color: FAUST_ACCENT }
              : { color: "rgba(255,255,255,0.5)" }
          }
        >
          FAUST
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={active === "osm"}
          onClick={() => setActive("osm")}
          className="flex-1 rounded-full py-2.5 text-[13.5px] font-semibold transition-all duration-200"
          style={
            active === "osm"
              ? { backgroundColor: `${OSM_ACCENT}26`, color: OSM_ACCENT }
              : { color: "rgba(255,255,255,0.5)" }
          }
        >
          OSM
        </button>
      </div>

      {/* The tab already says "FAUST"/"OSM" — repeating it as a big heading
          right below was pure duplication, so only the one-line description
          stays here. */}
      <p className="text-center text-[13px] leading-5 text-white/55">
        {section.subtitle}
      </p>

      {/* Keying by product forces a remount, which resets FaqAccordion's
          internal open-state — so switching products always closes whatever
          was expanded, instead of leaking an "open" index across products. */}
      <div className="mt-4">
        <FaqAccordion key={active} faqs={section.faqs} />
      </div>
    </div>
  );
}
