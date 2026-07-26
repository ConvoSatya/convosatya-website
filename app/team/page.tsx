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
        name: "Ahmed Omar",
        title: "Founder",
        focus: "AI research and technical development",
        image: "/team/omar.png",
        linkedin: "https://www.linkedin.com/in/ahmed-omars/",
    },
    {
        name: "Yogananda Manjunath",
        title: "Co-founder",
        focus: "Product direction, user experience, and execution",
        image: "/team/yogananda.png",
        linkedin: "https://www.linkedin.com/in/yogananda-manjunath-827113227/",
    },
];

export default function TeamPage() {
    return (
        <>
            <Navbar />

            <main className="overflow-x-hidden bg-[#04060A] text-white/90">
                {/* min-h-screen (not "100vh minus navbar") is the fix for the footer
                    bleeding into view: with border-box padding, subtracting the
                    navbar height from min-height just let the footer creep in by
                    that same amount. Setting the floor to a full viewport and
                    letting top padding clear the navbar inside it guarantees the
                    footer never starts before one full screen. */}
                <div className="flex min-h-screen flex-col justify-center pt-20 pb-8 sm:pt-24">
                    <section className="px-6 text-center sm:px-10 lg:px-24">
                        <h1 className="text-[28px] font-bold tracking-tight text-white/90 sm:text-[36px]">
                            Meet the founders
                        </h1>
                        <p className="mt-2 text-sm text-white/55 sm:text-base">
                            Built from eight months of AI cybersecurity research.{" "}
                            <a
                                href="https://arxiv.org/abs/2607.11707"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-teal-300/90 no-underline transition-colors hover:text-teal-200"
                            >
                                Read the research ↗
                            </a>
                        </p>
                    </section>

                    <section className="mt-8 px-6 sm:px-10 lg:px-24">
                        {/* justify-between let the gap grow with the viewport,
                            which made it too wide on desktop. A fixed gap keeps
                            the cards a comfortable, consistent distance apart
                            while the row still centers within the full-width
                            section instead of a cramped narrow box. */}
                        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-10">
                            {founders.map((founder) => (
                                <div
                                    key={founder.name}
                                    className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03]"
                                >
                                    {/* Portrait aspect ratio (taller than wide) keeps the
                                        square source photo from being cropped vertically —
                                        cover only trims a little off the sides, so the
                                        whole head stays visible instead of the hairline
                                        getting cut off. */}
                                    <Image
                                        src={founder.image}
                                        alt={`${founder.name} photo`}
                                        fill
                                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                        sizes="(max-width: 640px) 100vw, 380px"
                                        priority
                                    />

                                    {/* soft scrim so the name/role stay readable over the photo */}
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                                        <div>
                                            <h2 className="text-[21px] font-bold leading-tight tracking-tight text-white/95">
                                                {founder.name}
                                            </h2>
                                            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-300/90">
                                                {founder.title}
                                            </p>
                                            <p className="mt-1.5 text-[13px] leading-5 text-white/65">
                                                {founder.focus}
                                            </p>
                                        </div>

                                        <a
                                            href={founder.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${founder.name} on LinkedIn`}
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-200 hover:border-teal-400/40 hover:text-teal-300"
                                        >
                                            <LinkedInIcon />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </>
    );
}
