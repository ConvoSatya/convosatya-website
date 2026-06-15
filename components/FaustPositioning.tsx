import { AlertTriangle } from "lucide-react";
import Reveal from "./Reveal";

/* Positioning section — "why is FAUST different?" Normal flow: header, then
   the scam-progression timeline directly below it. Stages stagger in on
   scroll (no pinning, no scrub, no gaps). */

interface Stage {
  label: string;
  text: string;
  alert?: boolean;
}

const stages: Stage[] = [
  { label: "Wrong number", text: "Hey, is this Alex?" },
  { label: "Trust building", text: "Where are you based?" },
  { label: "Crypto mention", text: "Good money in crypto lately" },
  { label: "Scam detected", text: "High-risk scam", alert: true },
];

const nodeColor = [
  "bg-white/30 ring-white/10",
  "bg-teal-400/60 ring-teal-400/10",
  "bg-teal-400 ring-teal-400/15",
  "bg-red-400 ring-red-400/20",
];

function Bubble({ stage }: { stage: Stage }) {
  if (stage.alert) {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-[12px] font-semibold leading-snug text-red-300">
        <AlertTriangle size={13} className="shrink-0" />
        {stage.text}
      </div>
    );
  }
  return (
    <div className="rounded-xl rounded-bl-sm border border-white/5 bg-[#1A1F2D] px-3 py-2 text-[12px] leading-snug text-white/85">
      {stage.text}
    </div>
  );
}

export default function FaustPositioning() {
  return (
    <section className="relative bg-black px-6 py-16 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        {/* Header */}
        <Reveal>
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-teal-400">
            Why FAUST is different
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-tight text-white sm:text-[36px] md:text-[44px]">
            Scams don&apos;t start with links.
            <br />
            They start with <span className="text-teal-400">conversations.</span>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mx-auto mt-6 max-w-xl text-[14px] leading-7 text-white/60 sm:text-[15px]">
            Most security tools analyze messages. FAUST analyzes the
            conversation behind them.
          </p>
        </Reveal>

        {/* Scam progression — desktop (horizontal), stages stagger in */}
        <div className="relative mx-auto mt-12 hidden max-w-3xl sm:block">
          <div
            className="absolute left-[12.5%] right-[12.5%] top-[74px] h-px bg-gradient-to-r from-teal-400/55 via-teal-400/45 to-red-400/55"
            aria-hidden="true"
          />
          <div className="grid grid-cols-4 gap-3">
            {stages.map((stage, i) => (
              <Reveal key={stage.label} from="soft" delay={i * 130}>
                <div className="relative flex flex-col items-center">
                  <div className="flex h-[68px] items-start justify-center">
                    <Bubble stage={stage} />
                  </div>
                  <div className={`z-10 h-3 w-3 rounded-full ring-4 ${nodeColor[i]}`} />
                  <p
                    className={`mt-3 text-[12px] font-medium ${
                      stage.alert ? "text-red-300/80" : "text-white/50"
                    }`}
                  >
                    {stage.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Scam progression — mobile (vertical) */}
        <div className="relative mx-auto mt-10 max-w-[260px] text-left sm:hidden">
          <div
            className="absolute left-[5px] top-3 bottom-3 w-px bg-gradient-to-b from-teal-400/50 to-red-400/50"
            aria-hidden="true"
          />
          <div className="space-y-5">
            {stages.map((stage, i) => (
              <Reveal key={stage.label} from="soft" delay={i * 100}>
                <div className="relative flex items-center gap-4">
                  <div className={`z-10 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ${nodeColor[i]}`} />
                  <div className="flex items-center gap-3">
                    <Bubble stage={stage} />
                    <span
                      className={`text-[11px] font-medium ${
                        stage.alert ? "text-red-300/80" : "text-white/45"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
