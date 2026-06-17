"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "motion/react";

const ASSET = "/convosatya-landing-assets";

const MARQUEE = [
  "Human-centered",
  "Productivity",
  "Online safety",
  "Trust",
  "Clarity",
  "Calm intelligence",
  "Protective by design",
];

const line = {
  hidden: { opacity: 0, y: 26, filter: "blur(12px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function LandingPage() {
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 });
  const lx = useSpring(px, { stiffness: 130, damping: 26 });
  const ly = useSpring(py, { stiffness: 130, damping: 26 });
  const { scrollY } = useScroll();

  const bgX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const bgScroll = useTransform(scrollY, [0, 900], [0, 60]);
  const floatX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const floatY = useTransform(sy, [-0.5, 0.5], [-30, 30]);
  const floatScroll = useTransform(scrollY, [0, 900], [0, 150]);
  const humanX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const humanY = useTransform(sy, [-0.5, 0.5], [-12, 12]);
  const humanScroll = useTransform(scrollY, [0, 900], [0, 90]);
  const glowX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const glowY = useTransform(sy, [-0.5, 0.5], [14, -14]);

  function handleMove(e: React.MouseEvent) {
    if (reduce) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
    px.set(e.clientX);
    py.set(e.clientY);
  }

  return (
    <div className="bg-[#060509] text-[#F7F3EC]">
      <section
        onMouseMove={handleMove}
        className="relative flex min-h-[100svh] flex-col overflow-hidden"
      >
        {/* ===== Layer stack ===== */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {/* Aurora */}
          <motion.div
            aria-hidden
            animate={reduce ? undefined : { rotate: [0, 360] }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-[34%] h-[130vmax] w-[130vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-[140px]"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(34,197,94,0.24), rgba(45,212,191,0.24), rgba(34,211,238,0.18), rgba(34,197,94,0.24))",
            }}
          />

          {/* Background */}
          <motion.div style={{ y: bgScroll }} className="absolute inset-[-6%]">
            <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0">
              <Image
                src={`${ASSET}/convosatya_hero_background.webp`}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Floating elements */}
          <motion.div
            style={{ y: floatScroll }}
            className="absolute inset-[-8%] opacity-40"
          >
            <motion.div style={{ x: floatX, y: floatY }} className="absolute inset-0">
              <Image
                src={`${ASSET}/hero-floating-elements.png`}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Human / device */}
          <motion.div
            style={{ y: humanScroll }}
            className="absolute bottom-0 right-[-6%] top-0 w-[72%] opacity-60 md:w-[56%] md:opacity-90"
          >
            <motion.div style={{ x: humanX, y: humanY }} className="absolute inset-0">
              <motion.div
                animate={reduce ? undefined : { y: [0, -14, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={`${ASSET}/hero-human-device.png`}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 60vw"
                  className="object-contain object-bottom"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Soft protective glow (provided transparent overlay asset) */}
          <motion.div
            aria-hidden
            style={{ x: glowX, y: glowY }}
            animate={reduce ? undefined : { opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-[-6%] mix-blend-screen"
          >
            <Image
              src={`${ASSET}/hero-glow-overlay.png`}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>

          {/* Color grade + vignette for legibility */}
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                "linear-gradient(120deg, rgba(34,197,94,0.12), transparent 45%, rgba(45,212,191,0.12))",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 56% at 50% 42%, rgba(6,5,9,0.66), transparent 72%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060509]/40 via-transparent to-[#060509]" />

          {/* Cursor protective light */}
          {!reduce && (
            <motion.div style={{ x: lx, y: ly }} className="absolute left-0 top-0">
              <div
                className="h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[64px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(236,253,245,0.5), rgba(45,212,191,0.22) 38%, transparent 66%)",
                }}
              />
            </motion.div>
          )}
        </div>

        {/* Site navbar */}
        <Navbar />

        {/* ===== Hero text (centered, cinematic) ===== */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-6">
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              variants={line}
              custom={0}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mb-7 flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-white/55"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-green-500/60" />
              ConvoSatya
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-teal-400/60" />
            </motion.p>

            <h1 className="text-balance text-[2.1rem] font-semibold leading-[1.08] tracking-tight [text-shadow:0_2px_50px_rgba(0,0,0,0.55)] sm:text-5xl md:text-[4rem]">
              <motion.span
                variants={line}
                custom={1}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                Making digital life safer,
              </motion.span>
              <motion.span
                variants={line}
                custom={2}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                smarter, and more meaningful
              </motion.span>
              <motion.span
                variants={line}
                custom={3}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="block"
              >
                with{" "}
                <span className="bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-transparent">
                  human-centered AI
                </span>
                .
              </motion.span>
            </h1>

            <motion.p
              variants={line}
              custom={4}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/70"
            >
              Our AI products are designed to enhance productivity and online
              safety.
            </motion.p>

            <motion.div
              variants={line}
              custom={5}
              initial={reduce ? false : "hidden"}
              animate="show"
              className="mt-11 flex flex-wrap items-center justify-center gap-6"
            >
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Link
                  href="/products/faust"
                  className="group relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-8 py-4 text-sm font-medium text-[#F7F3EC] no-underline backdrop-blur-md transition-colors duration-300 hover:border-teal-400/50 hover:bg-white/[0.09] hover:shadow-[0_0_50px_-10px_rgba(34,197,94,0.5),0_0_72px_-14px_rgba(34,211,238,0.45)]"
                >
                  Explore Our Work
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ===== Kinetic mission marquee ===== */}
        <div className="relative z-10 overflow-hidden border-t border-white/[0.06] py-5">
          <motion.div
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-12 whitespace-nowrap pl-12 text-xs uppercase tracking-[0.32em] text-white/30"
          >
            {[...MARQUEE, ...MARQUEE].map((word, i) => (
              <span key={i} className="flex items-center gap-12">
                {word}
                <span className="text-teal-400/50">&#9679;</span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== Explore our products (CTA) ===== */}
      <section className="relative px-6 py-32 sm:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(34,197,94,0.08), transparent 70%)",
          }}
        />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="relative mx-auto max-w-5xl text-center"
        >
          <p className="mb-4 bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-xs uppercase tracking-[0.4em] text-transparent">
            Our products
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#F7F3EC] sm:text-4xl">
            Explore what we&apos;re building
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/60">
            Two products, one mission &mdash; technology that protects you and
            amplifies what you can do.
          </p>

          <div className="mt-12 grid gap-6 text-left sm:grid-cols-2">
            <Link
              href="/products/faust"
              className="group relative flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 no-underline backdrop-blur-md transition-colors duration-300 hover:border-green-500/45 hover:bg-white/[0.06]"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-green-500/90">
                FAUST
              </span>
              <span className="mt-3 text-xl font-semibold text-[#F7F3EC]">
                Conversational scam detection
              </span>
              <span className="mt-2 flex-1 text-sm leading-7 text-white/60">
                Real-time, conversational protection against scams that no longer
                look like scams.
              </span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#F7F3EC]">
                Learn about FAUST
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </span>
            </Link>

            <Link
              href="/products/osm"
              className="group relative flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 no-underline backdrop-blur-md transition-colors duration-300 hover:border-teal-400/45 hover:bg-white/[0.06]"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-teal-400/80">
                OSM
              </span>
              <span className="mt-3 text-xl font-semibold text-[#F7F3EC]">
                Your private AI discussion feed
              </span>
              <span className="mt-2 flex-1 text-sm leading-7 text-white/60">
                Turn your documents and ideas into posts debated by a room of AI
                minds &mdash; kept entirely in your own Drive.
              </span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#F7F3EC]">
                Learn about OSM
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
