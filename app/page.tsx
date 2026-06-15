import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ConvoSatya",
  alternateName: ["Convo Satya", "convosatya", "convo satya"],
  url: "https://www.convosatya.com",
  logo: "https://www.convosatya.com/ConvoSatya.png",
  description:
    "ConvoSatya is a cybersecurity startup building AI-powered tools for scam detection, scam prevention, and post-scam reporting.",
  email: "support@convosatya.com",
  sameAs: [
    "https://www.linkedin.com/company/convosatya/",
    "https://github.com/ConvoSatya",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ConvoSatya",
  alternateName: ["Convo Satya", "convosatya", "convo satya"],
  url: "https://www.convosatya.com",
  description:
    "ConvoSatya is a cybersecurity startup building FAUST, an AI-powered conversational scam detection product.",
  publisher: {
    "@type": "Organization",
    name: "ConvoSatya",
    url: "https://www.convosatya.com",
  },
};

export const metadata: Metadata = {
  title: "ConvoSatya - AI Security for Conversations",
  description:
    "ConvoSatya is a cybersecurity startup building AI-powered products that detect scams and protect people in real time.",
  keywords: [
    "ConvoSatya",
    "FAUST",
    "scam detection",
    "AI fraud detection",
    "conversational AI security",
  ],
  openGraph: {
    title: "ConvoSatya - AI Security for Conversations",
    description:
      "ConvoSatya builds AI-powered products that detect scams and protect people in real time.",
    url: "https://www.convosatya.com",
    siteName: "ConvoSatya",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={websiteSchema} />

      <Navbar />

      <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-center">
        <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-teal-400">
          ConvoSatya
        </p>
        <h1 className="max-w-3xl text-[34px] font-bold leading-[1.1] tracking-tight text-white sm:text-[48px] md:text-[60px]">
          AI security for the conversations that matter.
        </h1>
        <p className="mt-6 max-w-xl text-[16px] leading-7 text-white/60 sm:text-[18px]">
          We build AI-powered products that detect scams and protect people in
          real time.
        </p>
        <div className="mt-10">
          <Link
            href="/product/faust"
            className="inline-flex items-center justify-center rounded-full bg-[#29B0A4] px-6 py-3 text-sm font-semibold text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] no-underline transition-all duration-200 hover:bg-[#2EC4B6] hover:-translate-y-0.5 active:scale-95"
          >
            Explore FAUST →
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
