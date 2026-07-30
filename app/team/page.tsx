import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
    title: "Team - ConvoSatya",
    description:
        "Meet the founders building ConvoSatya, an AI-powered scam detection platform for real conversations.",
};

function LinkedInIcon({ size = 15 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
        </svg>
    );
}

const founders = [
    {
        name: "Ahmed Omar Salim Adnan",
        title: "Founder",
        focus:
            "Founder and AI product builder leading ConvoSatya’s vision, research, system architecture, and core product execution",
        notes: [
            "Industry experience across data science, machine learning, and AI product development",
            "3 research papers spanning NLP, computer vision, and AI cybersecurity",
            "Peer reviewer for Pattern Recognition · 10 reviews completed",
        ],
        image: "/team/omar-color.png",
        linkedin: "https://www.linkedin.com/in/ahmed-omars/",
        // Source photo sits slightly wider/smaller in frame than Yogananda's —
        // a modest zoom brings his face to a matching visual weight. Anchored
        // near the top edge so the extra scale crops from the bottom and sides
        // without cutting into his hairline.
        scale: 1.06,
    },
    {
        name: "Yogananda Manjunath",
        title: "Co-Founder",
        focus:
            "Leading product direction, user experience, brand development, and go-to-market strategy",
        notes: [
            "Product and UX strategy across OSM and FAUST",
            "Brand positioning and go-to-market execution",
            <>
                Volunteer at{" "}
                <a
                    href="https://www.aicollective.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm text-inherit no-underline transition-opacity duration-200 hover:underline hover:opacity-80 focus-visible:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-500"
                >
                    The AI Collective
                </a>{" "}
                | World&rsquo;s Largest AI Community
            </>,
        ],
        image: "/team/yogananda-color.png",
        linkedin: "https://www.linkedin.com/in/yogananda-manjunath-827113227/",
        scale: 1,
    },
];

export default function TeamPage() {
    return (
        <>
            <Navbar />

            <main className="overflow-x-hidden">
                {/* Cream founders chapter — same card design as the landing
                    page's Meet the Team section. */}
                <section className="bg-[#FAF7F1] px-6 pb-16 pt-24 text-[#1C1B22] sm:px-8 sm:pb-20 sm:pt-28 lg:px-10">
                    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 sm:flex-row sm:items-stretch sm:justify-center sm:gap-8 md:gap-10">
                        {founders.map((founder) => (
                            <div
                                key={founder.name}
                                className="flex w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_20px_45px_-32px_rgba(28,27,34,0.3)]"
                            >
                                <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden">
                                    <Image
                                        src={founder.image}
                                        alt={`${founder.name} photo`}
                                        fill
                                        className="object-cover object-center"
                                        style={
                                            founder.scale !== 1
                                                ? {
                                                      transform: `scale(${founder.scale})`,
                                                      transformOrigin: "50% 12%",
                                                  }
                                                : undefined
                                        }
                                        sizes="(max-width: 640px) 100vw, 380px"
                                        priority
                                    />
                                </div>

                                <div className="flex flex-1 flex-col p-5 sm:p-6">
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                        <h2 className="text-lg font-semibold leading-tight text-stone-900 sm:text-xl">
                                            {founder.name}
                                        </h2>
                                        <a
                                            href={founder.linkedin}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-semibold text-stone-600 no-underline transition-colors duration-200 hover:border-teal-500/50 hover:text-teal-600"
                                        >
                                            <LinkedInIcon size={13} />
                                            LinkedIn
                                        </a>
                                    </div>
                                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-600">
                                        {founder.title}
                                    </p>
                                    <p className="mt-2 text-[13px] leading-6 text-stone-500 sm:text-sm">
                                        {founder.focus}
                                    </p>
                                    {founder.notes.map((note, noteIndex) => (
                                        <p
                                            key={noteIndex}
                                            className="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-stone-400"
                                        >
                                            <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                                            <span>{note}</span>
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
