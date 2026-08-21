"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/* Same singleton gsap/ScrollTrigger the SmoothScrollProvider already drives
   from a single gsap.ticker RAF loop — ES modules are singletons, so importing
   here does not create a second instance, a second ticker, or a second loop.
   Registration is idempotent; the window guard keeps this safe during the
   server render pass that Next.js performs on "use client" modules. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

/* DESKTOP_QUERY is deliberately identical to SmoothScrollProvider's, so the
   desktop pinned timeline and Lenis are always enabled together — never one
   without the other.

   TOUCH_QUERY is capability-based rather than width-based on purpose: a touch
   tablet at 1024px wide is still a touch device and must get the touch build,
   and a phone held in landscape must not fall through to the desktop one just
   because it is now wider than 768px.

   The two are not a strict complement — a narrow window driven by a mouse
   (< 768px, hover, fine pointer) matches neither. That case is intentional and
   safe: no branch runs, the CSS below does not dim anything at that size, and
   the section renders as a plain, fully readable block in normal flow. */
const DESKTOP_QUERY = "(min-width: 768px) and (hover: hover) and (pointer: fine)";
const TOUCH_QUERY = "(hover: none), (pointer: coarse)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/* Pinned scroll distance, in viewport heights. Desktop can afford a long
   cinematic run; touch gets a much shorter one so the whole sequence lands in
   roughly two to three normal swipes instead of feeling like a scroll trap. */
const DESKTOP_PIN_FACTOR = 3.2;
const MOBILE_PIN_FACTOR = 2.0;

/* Scrub catch-up. Touch scrolling already carries its own momentum, so it needs
   far less smoothing than a mouse wheel before the playhead feels attached. */
const DESKTOP_SCRUB = 1;
const MOBILE_SCRUB = 0.5;

/* Both timelines are authored on a 0-100 scale, so the ranges read directly as
   percentages of that build's pinned scroll distance. Same beats in both, just
   compressed for touch: the holds shorten more than the reveals do, because the
   reveals are the content and the holds are only punctuation. */
const DESKTOP_T = {
  settleEnd: 8, //   0-8     initial quiet hold
  s1Start: 8, //     8-38    sentence 1 reveals word by word
  s1Span: 30, //    38-50    deliberate pause
  s2Start: 50, //   50-76    sentence 2 reveals word by word
  s2Span: 26,
  holdEnd: 94, //   76-94    both sentences held complete
  total: 100, //    94-100   release buffer before unpinning
  glowSpan: 6,
};

const MOBILE_T = {
  settleEnd: 6, //   0-6     initial hold
  s1Start: 6, //     6-40    sentence 1 reveals word by word
  s1Span: 34, //    40-52    pause
  s2Start: 52, //   52-82    sentence 2 reveals word by word
  s2Span: 30,
  holdEnd: 82, //   82-100   completed hold, then release
  total: 100,
  glowSpan: 6,
};

/* Splitting on the sentence itself guarantees the animated word layer and the
   screen-reader sentence can never drift apart. The final word carries the
   accent colour and the finishing glow, question mark included. */
const QUESTIONS = [
  {
    line: "1",
    text: "But how many of these conversations are safe?",
    accentClass: "text-teal-400",
    glow: "0 0 18px rgba(45, 212, 191, 0.35)",
    pClass:
      "mx-auto max-w-2xl text-lg font-medium leading-[1.35] tracking-tight text-white/90 sm:text-[2.25rem] lg:max-w-5xl lg:whitespace-nowrap lg:text-[2rem]",
  },
  {
    line: "2",
    text: "And how many are actually meaningful?",
    accentClass: "text-purple-200",
    glow: "0 0 18px rgba(216, 180, 254, 0.32)",
    pClass:
      "mx-auto max-w-2xl text-lg font-medium leading-[1.35] tracking-tight text-white/90 sm:text-[2.25rem]",
  },
] as const;

/* Words overlap heavily (each fades for far longer than the gap between starts)
   so the sentence reads as one continuous illumination rather than a sequence
   of individual words switching on. */
function addReveal(
  tl: gsap.core.Timeline,
  words: HTMLElement[],
  startAt: number,
  span: number,
) {
  const count = words.length;
  const stagger = count > 1 ? (span * 0.62) / (count - 1) : 0;
  const duration = span - stagger * (count - 1);

  tl.fromTo(
    words,
    { opacity: 0.08, y: 8, filter: "blur(3px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration,
      stagger,
      ease: "power2.out",
    },
    startAt,
  );
}

function readNavbarHeight() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--navbar-h")
    .trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 56;
}

export default function QuestionSection() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const q = (selector: string) =>
        gsap.utils.toArray<HTMLElement>(selector, root);

      const s1Words = q('[data-qs-line="1"] [data-qs-word]');
      const s2Words = q('[data-qs-line="2"] [data-qs-word]');
      const s1Accent = q('[data-qs-line="1"] [data-qs-accent]');
      const s2Accent = q('[data-qs-line="2"] [data-qs-accent]');
      if (!s1Words.length || !s2Words.length) return;

      /* Desktop and touch differ only in three numbers — the beats, the pinned
         distance and the scrub. Building both from one function keeps them from
         drifting apart as either is tuned later. */
      const buildStory = (
        timing: typeof DESKTOP_T,
        pinFactor: number,
        scrub: number,
      ) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            /* Functions, not static strings, so invalidateOnRefresh re-reads the
               live navbar height and viewport on every refresh/resize instead of
               reusing values measured at mount. */
            start: () => `top ${readNavbarHeight()}px`,
            end: () => `+=${Math.round(window.innerHeight * pinFactor)}`,
            pin: true,
            pinSpacing: true,
            scrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Initial quiet hold before anything moves.
        tl.to({}, { duration: timing.settleEnd });

        // Sentence 1 illuminates, "safe?" landing last and finishing with glow.
        addReveal(tl, s1Words, timing.s1Start, timing.s1Span);
        tl.fromTo(
          s1Accent,
          { textShadow: "0 0 0px rgba(45, 212, 191, 0)" },
          {
            textShadow: QUESTIONS[0].glow,
            duration: timing.glowSpan,
            ease: "power2.out",
          },
          timing.s1Start + timing.s1Span - timing.glowSpan,
        );

        // Deliberate pause — nothing animates between the two reveals.

        // Sentence 2 illuminates, "meaningful?" landing last.
        addReveal(tl, s2Words, timing.s2Start, timing.s2Span);
        tl.fromTo(
          s2Accent,
          { textShadow: "0 0 0px rgba(216, 180, 254, 0)" },
          {
            textShadow: QUESTIONS[1].glow,
            duration: timing.glowSpan,
            ease: "power2.out",
          },
          timing.s2Start + timing.s2Span - timing.glowSpan,
        );

        // Both sentences held complete, then a release buffer so the unpin
        // never feels abrupt.
        tl.to({}, { duration: timing.total - timing.holdEnd }, timing.holdEnd);
      };

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: DESKTOP_QUERY,
          isTouch: TOUCH_QUERY,
          reduceMotion: REDUCED_MOTION_QUERY,
        },
        (context) => {
          const { isDesktop, isTouch, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            isTouch: boolean;
            reduceMotion: boolean;
          };

          /* Reduced motion: no pin, no scrub, no word animation, no glow. The
             CSS below is gated on prefers-reduced-motion: no-preference, so the
             words are already fully visible at normal section height — there is
             simply nothing to do here. */
          if (reduceMotion) return;

          /* Touch is checked first: a touch device wide enough to also satisfy
             DESKTOP_QUERY (a landscape phone, a large tablet) must still get the
             shorter touch build, never the long desktop one. */
          if (isTouch) {
            buildStory(MOBILE_T, MOBILE_PIN_FACTOR, MOBILE_SCRUB);
          } else if (isDesktop) {
            buildStory(DESKTOP_T, DESKTOP_PIN_FACTOR, DESKTOP_SCRUB);
          }
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-qs-section
      className="relative flex min-h-[100svh] w-full items-center justify-center bg-[#090E0D] px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Initial-render safety. The dim start state lives in CSS rather than
          waiting for GSAP, so the words never paint fully-lit for a frame
          before hydration. The three comma-separated alternatives below mirror
          the two JS branches exactly — desktop-with-a-mouse, or any touch
          device — so a build that pins is always the one that dims, and the
          stage height matches the pin. Every shared guard is deliberate:
            scripting: enabled  -> JS off means the words stay fully readable
            no-preference       -> reduced motion is never dimmed
          A no-JS, reduced-motion, or narrow-mouse-window visitor matches none
          of the three and keeps the normal-flow section height with fully
          visible text. */}
      <style>{`
        @media (scripting: enabled) and (prefers-reduced-motion: no-preference)
                 and (min-width: 768px) and (hover: hover) and (pointer: fine),
               (scripting: enabled) and (prefers-reduced-motion: no-preference)
                 and (hover: none),
               (scripting: enabled) and (prefers-reduced-motion: no-preference)
                 and (pointer: coarse) {
          [data-qs-section] {
            min-height: 0;
            height: calc(100svh - var(--navbar-h));
          }
          [data-qs-word] {
            opacity: 0.08;
            transform: translateY(8px);
            filter: blur(3px);
          }
        }
      `}</style>

      {/* Vertical rhythm between the two questions lives here on the parent,
          not as a margin on the second sentence. The ladder is not monotonic
          because the type sizes are not: below sm both questions are 18px, from
          sm both are 36px, and from lg the first drops to 32px while the second
          stays 36px. Each step is tuned so the *optical* (ink-to-ink) gap lands
          on target — roughly 20px on phones, 23px on tablets, 27px on desktop —
          rather than so the raw box values look tidy. */}
      <div className="mx-auto w-full max-w-5xl space-y-3 text-balance text-center sm:space-y-2 lg:space-y-3">
        {QUESTIONS.map(({ line, text, accentClass, pClass }) => {
          const words = text.split(" ");
          const lastIndex = words.length - 1;

          return (
            <p key={line} data-qs-line={line} className={pClass}>
              {/* Animated layer: hidden from assistive tech so the split words
                  are never announced one at a time. */}
              <span aria-hidden="true">
                {words.map((word, index) => (
                  <Fragment key={index}>
                    {index > 0 && " "}
                    <span
                      data-qs-word
                      {...(index === lastIndex ? { "data-qs-accent": "" } : {})}
                      className={`inline-block ${index === lastIndex ? accentClass : ""}`}
                    >
                      {word}
                    </span>
                  </Fragment>
                ))}
              </span>

              {/* The real sentence, intact and announced exactly once. */}
              <span className="sr-only">{text}</span>
            </p>
          );
        })}
      </div>
    </section>
  );
}
