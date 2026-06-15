import { Fragment } from "react";
import { Check, X } from "lucide-react";
import Reveal from "./Reveal";

const competitors = ["DataVisor", "Hiya", "Sift", "BeeSafe"];

// Faint, distinct column tints so the eye can track competitors on dark.
const competitorTints = [
  "bg-blue-400/[0.05]",
  "bg-amber-400/[0.05]",
  "bg-violet-400/[0.05]",
  "bg-rose-400/[0.05]",
];

interface Row {
  capability: string;
  values: boolean[]; // four competitors, in order
  faust: boolean;
}

const rows: Row[] = [
  { capability: "Protects the person, not just the bank", values: [false, true, false, true], faust: true },
  { capability: "Analyzes full conversation, not single messages", values: [false, false, false, false], faust: true },
  { capability: "Multi-modal: text, images, video", values: [false, false, false, false], faust: true },
  { capability: "Catches scam before money moves", values: [false, true, false, true], faust: true },
  { capability: "Works across channels, not one", values: [true, false, true, false], faust: true },
  { capability: "Defensive: protects victim, not baits scammer", values: [true, true, true, false], faust: true },
];

function Mark({ on, strong = false }: { on: boolean; strong?: boolean }) {
  return on ? (
    <Check
      size={strong ? 20 : 18}
      strokeWidth={2.5}
      className="text-teal-400"
      aria-label="Yes"
    />
  ) : (
    <X size={18} strokeWidth={2.5} className="text-red-400/40" aria-label="No" />
  );
}

export default function FaustComparison() {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-12 text-center md:mb-14">
          <Reveal>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-teal-400">
              Comparison
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mb-4 text-[26px] font-bold tracking-tight text-white sm:text-[32px] md:text-[40px]">
              How FAUST compares
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto max-w-2xl text-[14px] leading-7 text-white/60 sm:text-[16px]">
              Others catch fraud after the money&apos;s gone. FAUST catches the
              scam while it&apos;s still a conversation.
            </p>
          </Reveal>
        </div>

        {/* Desktop table */}
        <Reveal from="soft" className="hidden md:block">
          <div className="grid grid-cols-[minmax(200px,1.7fr)_repeat(5,minmax(0,1fr))] text-center">
            {/* Header row */}
            <div className="border-b border-white/10 px-4 py-4 text-left text-[12px] font-medium uppercase tracking-[0.1em] text-white/40">
              Capability
            </div>
            {competitors.map((c, i) => (
              <div
                key={c}
                className={`border-b border-white/10 px-3 py-4 text-[15px] font-semibold text-white/80 ${competitorTints[i]}`}
              >
                {c}
              </div>
            ))}
            <div className="rounded-t-xl border-x border-t-2 border-teal-400/40 bg-teal-400/[0.08] px-3 py-4 text-[15px] font-bold text-teal-300">
              FAUST
            </div>

            {/* Body rows */}
            {rows.map((row, ri) => {
              const last = ri === rows.length - 1;
              return (
                <Fragment key={row.capability}>
                  <div className="flex items-center border-b border-white/[0.06] px-4 py-5 text-left text-[14px] font-medium leading-snug text-white/85">
                    {row.capability}
                  </div>
                  {row.values.map((v, ci) => (
                    <div
                      key={ci}
                      className={`flex items-center justify-center border-b border-white/[0.06] px-3 py-5 ${competitorTints[ci]}`}
                    >
                      <Mark on={v} />
                    </div>
                  ))}
                  <div
                    className={`flex items-center justify-center border-x border-teal-400/20 bg-teal-400/[0.05] px-3 py-5 ${
                      last ? "rounded-b-xl border-b border-teal-400/30" : "border-b border-teal-400/15"
                    }`}
                  >
                    <Mark on={row.faust} strong />
                  </div>
                </Fragment>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile cards */}
        <div className="space-y-4 md:hidden">
          {rows.map((row, ri) => (
            <Reveal key={row.capability} from="soft" delay={ri * 60}>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <p className="mb-4 text-[15px] font-semibold leading-snug text-white">
                  {row.capability}
                </p>
                <div className="space-y-0.5">
                  {competitors.map((c, ci) => (
                    <div
                      key={c}
                      className="flex items-center justify-between px-1 py-1.5"
                    >
                      <span className="text-[14px] text-white/55">{c}</span>
                      <Mark on={row.values[ci]} />
                    </div>
                  ))}
                  <div className="mt-1.5 flex items-center justify-between rounded-lg border border-teal-400/20 bg-teal-400/[0.07] px-3 py-2">
                    <span className="text-[14px] font-semibold text-teal-300">
                      FAUST
                    </span>
                    <Mark on={row.faust} strong />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
