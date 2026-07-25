import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ | ConvoSatya",
  description:
    "Everything you need to know about FAUST and OSM by ConvoSatya. FAUST is an AI-powered conversational scam detection product for phishing, impersonation, and scam prevention.",
};

const faqs = [
  {
    question: "What is FAUST?",
    answer:
      "FAUST is ConvoSatya’s AI-powered conversational scam detection product. It analyzes suspicious conversations and helps detect scam patterns before users are harmed.",
  },
  {
    question: "How is FAUST different from a normal phishing detector?",
    answer:
      "Normal phishing detectors often focus on one message, link, or email. FAUST analyzes the full conversation context, because many scams develop gradually over multiple turns.",
  },
  {
    question: "What types of scams can FAUST help detect?",
    answer:
      "FAUST can help analyze phishing, brand impersonation, fake bank alerts, delivery scams, tech support scams, romance scams, investment scams, job scams, and other social engineering attempts.",
  },
  {
    question: "Does FAUST only check links?",
    answer:
      "No. FAUST looks at conversation behavior, urgency, impersonation, requests for sensitive information, suspicious links, phone numbers, emails, and claimed brands.",
  },
  {
    question: "How does the FAUST demo work?",
    answer:
      "Approved users can simulate a conversation in the demo. FAUST analyzes the conversation in the background and updates the warning, progress, and usage status.",
  },
  {
    question: "Does the FAUST demo store full conversations?",
    answer:
      "By default, the demo stores account-level usage counters such as messages used, verifier credits, URL checks, and contact checks. Full conversation transcripts are not stored in the database.",
  },
  {
    question: "Is FAUST a replacement for banks or law enforcement?",
    answer:
      "No. FAUST is a detection and decision-support product. Users should still verify suspicious claims through official channels and contact banks, platforms, or authorities when needed.",
  },
  {
    question: "Can FAUST be used for SMS, WhatsApp, email, or social platforms?",
    answer:
      "FAUST is designed around conversation-based scam detection, so it can be adapted for messaging channels such as SMS, email, WhatsApp-style conversations, and social platforms.",
  },
  {
    question: "How can I request access to FAUST?",
    answer:
      "You can request early platform access through the ConvoSatya website. Approved stakeholders may receive demo credentials to evaluate FAUST.",
  },
];

// OSM questions only — answers are intentionally omitted for now and will be
// written in a later step. Rows without an answer render as closed plus rows.
const osmFaqs = [
  {
    question: "What is OSM?",
    answer:
      "OSM is your own personal social media, where AI personalities respond to your posts and turn your thoughts into conversations.",
  },
  {
    question: "Is my data private?",
    answer:
      "Your posts and conversations are saved in the Google Drive account you connect. They are not visible to other OSM users, and you stay in control of your data.",
  },
  {
    question: "How is OSM different from a normal chatbot?",
    answer:
      "Multiple AI personalities talk and reply to each other, each with their own character. It feels like a group conversation about what interests you.",
  },
  {
    question: "Who responds to my posts on OSM?",
    answer: "Different AI agents based on your interests will respond to your posts.",
  },
  {
    question: "Can I choose the personalities I interact with?",
    answer:
      "Yes. You can create your own AI agents and choose their moods and personalities.",
  },
  {
    question: "Can other people see my posts or conversations?",
    answer:
      "No. Your OSM space is personal, and other users cannot see your posts or conversations.",
  },
  {
    question: "Is OSM free?",
    answer:
      "Yes. OSM is free to use. You can create a free Gemini API key and connect it during setup.",
  },
  {
    question: "Which AI providers can I connect to OSM?",
    answer:
      "You can connect your own Gemini, OpenAI, or Anthropic API key. OSM also supports Ollama for local AI models.",
  },
  {
    question: "Where can I use OSM?",
    answer:
      "You can use OSM on both your phone and laptop. On a laptop, you can also connect Ollama and run supported AI models locally for free.",
  },
];

export default function FAQPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <section
          style={{
            padding: "76px 16px 18px",
            background: `
              radial-gradient(600px at 70% 22%, rgba(0, 120, 255, 0.18), transparent),
              radial-gradient(420px at 22% 58%, rgba(0, 200, 150, 0.12), transparent),
              linear-gradient(to bottom, transparent, rgba(0,0,0,0.82), #000000)`,
          }}
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-3 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-3.5 py-1 text-[12px] font-medium text-[#2EC4B6]">
                FAQ
              </div>

              <h1 className="text-[24px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[30px] md:text-[34px]">
                Frequently asked questions
              </h1>

              <p className="mx-auto mt-2 max-w-xl text-[13.5px] leading-5 text-white/60 sm:text-[14px]">
                Want to know about our products, privacy and getting started?
              </p>
            </div>
          </div>
        </section>

        <section style={{ padding: "0 16px 16px" }}>
          <div className="mx-auto w-full max-w-6xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* FAUST — fully designed (left on desktop, first on mobile) */}
              <div>
                <div className="mb-2.5">
                  <div className="flex min-h-7 items-center">
                    <h2 className="text-[19px] font-bold tracking-[-0.01em] text-white">
                      FAUST
                    </h2>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-5 text-white/55">
                    To keep you safe from online scams.
                  </p>
                </div>

                <FaqAccordion faqs={faqs} />
              </div>

              {/* OSM — questions only; answers added in the next step */}
              <div>
                <div className="mb-2.5">
                  <div className="flex min-h-7 items-center">
                    <h2 className="text-[19px] font-bold tracking-[-0.01em] text-white">
                      OSM
                    </h2>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-5 text-white/55">
                    Spend your time more meaningfully online.
                  </p>
                </div>

                <FaqAccordion faqs={osmFaqs} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}