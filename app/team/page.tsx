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
        focus: "Leads ConvoSatya’s AI research, architecture, and engineering.",
        notes: [
            "2+ years of industry experience",
            "3+ years of academic research experience",
            "10+ peer reviews for Q1 journals"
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
        focus: "Leads product, user experience, brand, and go-to-market.",
        notes: [
            "2 years in software development",
            "Product and UI/UX across OSM and FAUST",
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
                <section className="bg-[#FAF7F1] px-6 pb-16 pt-24 text-[#1C1B22] sm:px-8 sm:pb-20 sm:pt-20 lg:px-10">
                    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 sm:flex-row sm:items-stretch sm:justify-center sm:gap-8 md:gap-10">
                        {founders.map((founder) => (
                            <div
                                key={founder.name}
                                className="flex w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_20px_45px_-32px_rgba(28,27,34,0.3)]"
                            >
                                <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden sm:aspect-auto sm:h-[clamp(340px,42vh,400px)]">
                                    {/* The zoom/anchor below only helps Omar's photo on the
                                        tall mobile 4:5 crop — on desktop the box is close to
                                        square, so a plain centered cover crop already frames
                                        both portraits naturally, and the zoom resets off. Uses
                                        Tailwind's own scale/origin utilities (not inline style)
                                        specifically so the sm: reset can win responsively. */}
                                    <Image
                                        src={founder.image}
                                        alt={`${founder.name} photo`}
                                        fill
                                        className={`object-cover object-center ${
                                            founder.scale !== 1
                                                ? "scale-[1.06] origin-[50%_12%] sm:scale-100 sm:origin-center"
                                                : ""
                                        }`}
                                        sizes="(max-width: 640px) 100vw, 380px"
                                        priority
                                    />
                                </div>

                                <div className="relative flex flex-1 flex-col px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
                                    {/* Absolutely positioned so it stays pinned to the
                                        card's top-right corner regardless of how long
                                        the name is or whether it wraps — the name gets
                                        matching right padding to clear it instead. */}
                                    <a
                                        href={founder.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="absolute right-5 top-5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-semibold text-stone-600 no-underline transition-colors duration-200 hover:border-teal-500/50 hover:text-teal-600 sm:right-6 sm:top-6"
                                    >
                                        <LinkedInIcon size={13} />
                                        LinkedIn
                                    </a>

                                    <h2 className="pr-28 text-lg font-semibold leading-tight text-stone-900 sm:pr-32 sm:text-xl">
                                        {founder.name}
                                    </h2>
                                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-600">
                                        {founder.title}
                                    </p>
                                    <p className="mt-[18px] text-[13px] leading-6 text-stone-500 sm:text-sm">
                                        {founder.focus}
                                    </p>
                                    <div className="mt-[14px] flex flex-col gap-3">
                                        {founder.notes.map((note, noteIndex) => (
                                            <p
                                                key={noteIndex}
                                                className="flex items-start gap-1.5 text-xs leading-5 text-stone-400"
                                            >
                                                <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                                                <span>{note}</span>
                                            </p>
                                        ))}
                                    </div>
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
