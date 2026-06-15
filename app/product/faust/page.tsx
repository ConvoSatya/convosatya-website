import type { Metadata } from "next";
import StructuredData from "@/components/StructuredData";

import Navbar from "../../../components/Navbar";
import Hero from "../../../components/Hero";
import FaustPositioning from "../../../components/FaustPositioning";
import PlatformCapabilities from "../../../components/PlatformCapabilities";
import WhyConvoSatya from "../../../components/WhyConvoSatya";
import FaustComparison from "../../../components/FaustComparison";
import Footer from "../../../components/Footer";

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FAUST",
  applicationCategory: "SecurityApplication",
  operatingSystem: "Web",
  url: "https://www.convosatya.com/product/faust",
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

export const metadata: Metadata = {
  title: "FAUST - AI Scam Detection by ConvoSatya",
  description:
    "FAUST is ConvoSatya's AI-powered conversational scam detection product that helps identify phishing, impersonation, and social engineering attacks across multi-turn conversations.",
  keywords: [
    "FAUST",
    "ConvoSatya",
    "scam detection",
    "AI fraud detection",
    "phishing protection",
    "conversational scam detection",
    "conversational AI security",
    "social engineering detection",
  ],
  openGraph: {
    title: "FAUST - AI Scam Detection by ConvoSatya",
    description:
      "FAUST by ConvoSatya helps detect conversational scams, phishing, impersonation, and fraud using AI-powered multi-turn analysis.",
    url: "https://www.convosatya.com/product/faust",
    siteName: "ConvoSatya",
    type: "website",
  },
};

export default function FaustPage() {
  return (
    <>
      <StructuredData data={softwareSchema} />

      <Navbar />
      <Hero />
      <FaustPositioning />
      <PlatformCapabilities />
      <WhyConvoSatya />
      <FaustComparison />
      <Footer />
    </>
  );
}
