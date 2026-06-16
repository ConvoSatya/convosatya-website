import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FAUST — ConvoSatya",
  description:
    "FAUST is ConvoSatya's conversational scam-detection engine: spot impersonation, urgency, and risky payment requests in real time, and turn messy evidence into a clear report.",
};

const signals = [
  {
    title: "Impersonation",
    body: "Detects when someone is posing as a bank, employer, relative, or official.",
  },
  {
    title: "Urgency & pressure",
    body: "Flags artificial deadlines and emotional pressure designed to rush a decision.",
  },
  {
    title: "Suspicious links",
    body: "Surfaces lookalike domains and risky URLs hidden in friendly-sounding messages.",
  },
  {
    title: "Payment requests",
    body: "Catches gift-card, crypto, and wire-transfer asks that signal a scam in progress.",
  },
];

export default function FaustProductPage() {
  return (
    <>
      <Navbar />
      <main className="bg-black">
        {/* Hero */}
        <section className="relative px-6 pb-16 pt-32 sm:px-10 lg:px-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.16),transparent_42%)]" />
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-teal-400">
              FAUST
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Catch the scam before it catches you
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
              FAUST reads a conversation the way a careful expert would — weighing
              context, intent, and risk signals in real time — so people can stop
              before they act, and document clearly if something already happened.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/faust-demo"
                className="inline-flex items-center justify-center rounded-xl bg-[#2EC4B6] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
              >
                Try the FAUST demo
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                Talk to us
              </Link>
            </div>
            <p className="mt-3 text-xs text-white/40">
              The demo is invite-only for now — sign in to check your access.
            </p>
          </div>
        </section>

        {/* Two pillars */}
        <section className="px-6 pb-20 sm:px-10 lg:px-24">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.025] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition hover:border-teal-400/35 hover:bg-white/[0.04]">
              <div className="mb-5 inline-flex self-start rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-teal-400">
                Before harm happens
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Real-time detection
              </h2>
              <p className="mt-4 flex-1 text-base leading-7 text-white/60">
                Paste or forward a conversation and FAUST assesses it turn by turn,
                explaining <em>why</em> something looks risky instead of just
                labeling it.
              </p>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.025] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition hover:border-teal-400/35 hover:bg-white/[0.04]">
              <div className="mb-5 inline-flex self-start rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-teal-400">
                After something goes wrong
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Clearer reporting
              </h2>
              <p className="mt-4 flex-1 text-base leading-7 text-white/60">
                Turn scattered messages and screenshots into an organized timeline
                with the key risk signals highlighted — ready to share with a bank,
                platform, or the authorities.
              </p>
            </div>
          </div>
        </section>

        {/* Signals grid */}
        <section className="px-6 pb-24 sm:px-10 lg:px-24">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
              What FAUST looks for
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {signals.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-teal-400/30 hover:bg-white/[0.04]"
                >
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-28 sm:px-10 lg:px-24">
          <div className="mx-auto max-w-4xl rounded-3xl border border-teal-400/20 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.12),transparent_60%)] p-10 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              See FAUST in action
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-white/60">
              Walk through a live scam conversation and watch FAUST reason about it
              in real time.
            </p>
            <Link
              href="/faust-demo"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#2EC4B6] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
            >
              Open the FAUST demo
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
