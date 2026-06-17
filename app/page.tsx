import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ConvoSatya",
  description:
    "ConvoSatya is a cybersecurity startup building FAUST (AI-powered conversational scam detection) and OSM (a private AI discussion feed).",
};

// Placeholder landing page. The previous landing content now lives at
// /products/faust; a new landing page will be designed here soon.
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#020617] text-white">
      <Navbar />
      <section className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-32 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.16),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_40%)]" />
        <div className="mx-auto max-w-2xl">
          <span className="inline-flex items-center text-2xl tracking-tight">
            <span className="font-semibold text-white">Convo</span>
            <span className="font-bold bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-transparent">
              Satya
            </span>
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A new home is on the way
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/60">
            We&apos;re redesigning our homepage. In the meantime, explore our
            products.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products/faust"
              className="inline-flex items-center justify-center rounded-xl bg-[#2EC4B6] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
            >
              Explore FAUST
            </Link>
            <Link
              href="/products/osm"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Explore OSM
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
