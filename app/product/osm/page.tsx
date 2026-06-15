import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

export const metadata: Metadata = {
  title: "OSM - One-Man Social Media by ConvoSatya",
  description:
    "OSM (One-Man Social Media) is an upcoming product from ConvoSatya. Coming soon.",
  openGraph: {
    title: "OSM - One-Man Social Media by ConvoSatya",
    description: "An upcoming product from ConvoSatya. Coming soon.",
    url: "https://www.convosatya.com/product/osm",
    siteName: "ConvoSatya",
    type: "website",
  },
};

export default function OsmPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-teal-500/25 bg-teal-500/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-teal-300">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-400" />
          Coming Soon
        </div>

        <h1 className="text-[40px] font-bold tracking-tight text-white sm:text-[56px] md:text-[68px]">
          OSM
        </h1>
        <p className="mt-3 text-[16px] font-medium text-white/70 sm:text-[18px]">
          One-Man Social Media
        </p>
        <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/55">
          Our next product is on the way. Built by ConvoSatya.
        </p>

        <div className="mt-10">
          <Link
            href="/product/faust"
            className="font-mono text-[13px] tracking-wide text-teal-400 no-underline transition-colors hover:text-teal-300"
          >
            Meanwhile, explore FAUST →
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
