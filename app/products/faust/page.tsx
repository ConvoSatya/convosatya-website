import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemStats from "@/components/ProblemStats";
import PlatformCapabilities from "@/components/PlatformCapabilities";
import WhyConvoSatya from "@/components/WhyConvoSatya";
import WhoItsFor from "@/components/WhoItsFor";
import Footer from "@/components/Footer";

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

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FAUST",
  applicationCategory: "SecurityApplication",
  operatingSystem: "Web",
  url: "https://www.convosatya.com/faust-demo",
  creator: {
    "@type": "Organization",
    name: "ConvoSatya",
    url: "https://www.convosatya.com",
  },
  description:
    "FAUST is ConvoSatya's AI-powered conversational scam detection product. It analyzes multi-turn conversations and verifies suspicious artifacts such as URLs, phone numbers, emails, and claimed brands.",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/LimitedAvailability",
    price: "0",
    priceCurrency: "USD",
  },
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
  title: "FAUST - AI Scam Detection | ConvoSatya",
  description:
    "FAUST is ConvoSatya's AI-powered conversational scam detection product that helps identify phishing, impersonation, and social engineering attacks across multi-turn conversations.",
  keywords: [
    "ConvoSatya",
    "FAUST",
    "scam detection",
    "AI fraud detection",
    "phishing protection",
    "conversational scam detection",
    "conversational AI security",
    "social engineering detection",
  ],
  openGraph: {
    title: "FAUST - AI Scam Detection | ConvoSatya",
    description:
      "FAUST by ConvoSatya helps detect conversational scams, phishing, impersonation, and fraud using AI-powered multi-turn analysis.",
    url: "https://www.convosatya.com/products/faust",
    siteName: "ConvoSatya",
    type: "website",
  },
};

// Migrated from the original landing page. This is now the FAUST product page.
export default function FaustProductPage() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={softwareSchema} />
      <StructuredData data={websiteSchema} />

      <Navbar />
      <Hero />
      <ProblemStats />
      <PlatformCapabilities />
      <WhyConvoSatya />
      <WhoItsFor />

      {/* Demo CTA */}
      <section className="px-6 pb-24 sm:px-10 lg:px-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#2EC4B6]/20 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.12),transparent_60%)] p-10 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            See FAUST in action
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-white/60">
            Walk through a live scam conversation and watch FAUST reason about it
            in real time.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/platform"
              className="inline-flex items-center justify-center rounded-xl border border-[#2EC4B6]/40 px-6 py-3 text-sm font-semibold text-[#2EC4B6] transition hover:border-[#2EC4B6]/70 hover:bg-[#2EC4B6]/10"
            >
              Request access
            </Link>
            <Link
              href="/faust-demo"
              className="inline-flex items-center justify-center rounded-xl bg-[#2EC4B6] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
            >
              Try the FAUST demo
            </Link>
          </div>
          <p className="mt-3 text-xs text-white/40">
            The demo is invite-only for now — sign in to check your access.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
