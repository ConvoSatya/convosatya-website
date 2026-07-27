import type { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
import LandingPage from "@/components/landing/LandingPage";
import Footer from "@/components/Footer";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ConvoSatya",
  alternateName: ["Convo Satya", "convosatya", "convo satya"],
  url: "https://www.convosatya.com",
  logo: "https://www.convosatya.com/ConvoSatya.png",
  description:
    "ConvoSatya builds human-centered AI products that make digital life safer, smarter, and more meaningful.",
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
    "Making digital life safer, smarter, and more meaningful with human-centered AI.",
  publisher: {
    "@type": "Organization",
    name: "ConvoSatya",
    url: "https://www.convosatya.com",
  },
};

export const metadata: Metadata = {
  title: "ConvoSatya | Safer, More Meaningful Conversations",
  description:
    "ConvoSatya builds AI products that make online conversations safer and more meaningful through FAUST and OSM.",
  keywords: [
    "ConvoSatya",
    "human-centered AI",
    "AI products",
    "online safety",
    "productivity AI",
  ],
  openGraph: {
    title: "ConvoSatya | Safer, More Meaningful Conversations",
    description:
      "ConvoSatya builds AI products that make online conversations safer and more meaningful through FAUST and OSM.",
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
      <LandingPage />
      <Footer />
    </>
  );
}
