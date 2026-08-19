"use client";

import Image from "next/image";
import Link from "next/link";
import { getActiveLenis } from "@/lib/lenis";

const navLinkClasses =
  "text-[14px] text-white/75 hover:text-teal-300 no-underline transition-colors duration-200";

const columnHeadingClasses =
  "mt-0 mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/55";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    // If we're already on the home page, just scroll up
    if (window.location.pathname === "/") {
      e.preventDefault();
      const lenis = getActiveLenis();
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#03050A]"
      style={{ maxWidth: "100vw" }}
    >
      {/* subtle navy tint, no teal glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[20rem]"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(30,58,95,0.14), transparent 70%)",
        }}
      />

      {/* ===== Mobile-only compact layout (<640px) — the sm:grid below
          handles tablet/desktop unchanged; this is a separate, bespoke
          block so the phone layout (two-column links, Game folded into
          Products, Connect as a row, logos in a row) can differ from the
          desktop grid without touching it at all. ===== */}
      <div className="relative mx-auto max-w-[1150px] px-6 pb-9 pt-8 sm:hidden">
        <Link
          href="/"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-[10px] no-underline opacity-90 transition-all hover:opacity-100"
        >
          <Image
            src="/ConvoSatya.png"
            alt="ConvoSatya logo"
            width={26}
            height={26}
            className="transition-transform group-hover:scale-105"
          />
          <span className="text-[17px] tracking-tight">
            <span className="font-semibold text-white">Convo</span>
            <span className="bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text font-bold text-transparent">
              Satya
            </span>
          </span>
        </Link>

        <p className="mt-2 max-w-[280px] text-[13px] leading-relaxed text-white/55">
          Making digital conversations safer, smarter, and more meaningful.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6">
          <div>
            <h4 className={columnHeadingClasses}>Products</h4>
            <div className="flex flex-col gap-3">
              <Link href="/products/faust" className={navLinkClasses}>
                FAUST
              </Link>
              <Link href="/products/osm" className={navLinkClasses}>
                OSM
              </Link>
            </div>

            <h4 className={`${columnHeadingClasses} mb-3 mt-4`}>Game</h4>
            <div className="flex flex-col gap-3">
              <Link href="/spot-the-scam" className={navLinkClasses}>
                Spot the Scam
              </Link>
            </div>
          </div>

          <div>
            <h4 className={columnHeadingClasses}>Company</h4>
            <div className="flex flex-col gap-3">
              <Link href="/team" className={navLinkClasses}>
                Team
              </Link>
              <Link href="/faq" className={navLinkClasses}>
                FAQ
              </Link>
              <a
                href="https://arxiv.org/abs/2607.11707"
                target="_blank"
                rel="noopener noreferrer"
                className={navLinkClasses}
              >
                Research
              </a>
              <Link href="/contact" className={navLinkClasses}>
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-7">
          <h4 className={columnHeadingClasses}>Connect</h4>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://www.instagram.com/convosatya.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/convosatya/"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/convosatya"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              X/Twitter
            </a>
          </div>
          <a
            href="mailto:support@convosatya.com"
            className={`${navLinkClasses} mt-3 block`}
          >
            support@convosatya.com
          </a>
        </div>

        <div className="mt-7">
          <h4 className={`${columnHeadingClasses} text-center`}>Part of</h4>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Image
              src="/nvidia.png"
              alt="NVIDIA Inception Program"
              width={501}
              height={217}
              className="h-7 w-auto"
            />
            <a
              href="https://startups.aws.com/showcase/startup-details/b4af80c2-d21f-4762-9d5b-612733592079"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ConvoSatya on AWS Startups"
              className="opacity-90 transition-opacity hover:opacity-100"
            >
              <span className="relative inline-block h-7 w-[42px]">
                <Image
                  src="/convosatya-landing-assets/aws.png"
                  alt="AWS Startups"
                  fill
                  sizes="42px"
                  className="object-contain brightness-0 invert"
                  style={{ clipPath: "inset(0 0 41% 0)" }}
                />
                <Image
                  src="/convosatya-landing-assets/aws.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="42px"
                  className="object-contain"
                  style={{ clipPath: "inset(59% 0 0 0)" }}
                />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* ===== Columns — tablet/desktop, unchanged ===== */}
      <div className="relative mx-auto hidden max-w-[1150px] gap-x-8 gap-y-10 px-6 py-11 sm:grid sm:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_0.85fr_0.85fr_0.5fr]">
        {/* Brand */}
        <div>
          <Link
            href="/"
            onClick={scrollToTop}
            className="group flex cursor-pointer items-center gap-[10px] no-underline opacity-90 transition-all hover:opacity-100"
          >
            <Image
              src="/ConvoSatya.png"
              alt="ConvoSatya logo"
              width={28}
              height={28}
              className="transition-transform group-hover:scale-105"
            />
            <span className="text-[18px] tracking-tight">
              <span className="font-semibold text-white">Convo</span>
              <span className="bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text font-bold text-transparent">
                Satya
              </span>
            </span>
          </Link>

          <p className="mt-4 max-w-[260px] text-[14px] leading-relaxed text-white/55">
            Making digital conversations safer, smarter, and more meaningful.
          </p>
        </div>

        {/* Products */}
        <div>
          <h4 className={columnHeadingClasses}>Products</h4>
          <div className="flex flex-col gap-3.5">
            <Link href="/products/faust" className={navLinkClasses}>
              FAUST
            </Link>
            <Link href="/products/osm" className={navLinkClasses}>
              OSM
            </Link>
          </div>

          <h4 className="mb-4 mt-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/55">
            Game
          </h4>
          <div className="flex flex-col gap-3.5">
            <Link href="/spot-the-scam" className={navLinkClasses}>
              Spot the Scam
            </Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className={columnHeadingClasses}>Company</h4>
          <div className="flex flex-col gap-3.5">
            <Link href="/team" className={navLinkClasses}>
              Team
            </Link>
            <Link href="/faq" className={navLinkClasses}>
              FAQ
            </Link>
            <Link href="/contact" className={navLinkClasses}>
              Contact
            </Link>
            <a
              href="https://arxiv.org/abs/2607.11707"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              Research
            </a>
          </div>
        </div>

        {/* Connect */}
        <div>
          <h4 className={columnHeadingClasses}>Connect</h4>
          <div className="flex flex-col gap-3.5">
            <a
              href="https://www.instagram.com/convosatya.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/convosatya/"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/convosatya"
              target="_blank"
              rel="noopener noreferrer"
              className={navLinkClasses}
            >
              X/Twitter
            </a>
            <a href="mailto:support@convosatya.com" className={navLinkClasses}>
              support@convosatya.com
            </a>
          </div>
        </div>

        {/* Part of — one fixed-width, centered column. Both logos sit in
            equal-width wrappers so their visual centers line up exactly,
            instead of each hugging a different edge by its own width. */}
        <div className="flex flex-col items-center text-center lg:mx-auto lg:w-[140px]">
          <h4 className={columnHeadingClasses}>Part of</h4>
          <div className="flex flex-col items-center gap-3.5">
            <div className="flex h-9 w-[140px] items-center justify-center">
              <Image
                src="/nvidia.png"
                alt="NVIDIA Inception Program"
                width={501}
                height={217}
                className="h-9 w-auto"
              />
            </div>
            <a
              href="https://startups.aws.com/showcase/startup-details/b4af80c2-d21f-4762-9d5b-612733592079"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ConvoSatya on AWS Startups"
              className="flex h-8 w-[140px] items-center justify-center opacity-90 transition-opacity hover:opacity-100"
            >
              {/* Two clipped copies: white "aws" wordmark on top, original
                  orange smile on the bottom, so the logo reads on dark. */}
              <span className="relative inline-block h-8 w-[48px]">
                <Image
                  src="/convosatya-landing-assets/aws.png"
                  alt="AWS Startups"
                  fill
                  sizes="48px"
                  className="object-contain brightness-0 invert"
                  style={{ clipPath: "inset(0 0 41% 0)" }}
                />
                <Image
                  src="/convosatya-landing-assets/aws.png"
                  alt=""
                  aria-hidden
                  fill
                  sizes="48px"
                  className="object-contain"
                  style={{ clipPath: "inset(59% 0 0 0)" }}
                />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="relative border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-[1150px] flex-col items-center justify-between gap-2 px-6 py-4 text-[12.5px] sm:flex-row">
          <p className="m-0 text-white/45">
            © 2026 ConvoSatya. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link
              href="/terms"
              className="text-white/45 no-underline transition-colors hover:text-white/80"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy"
              className="text-white/45 no-underline transition-colors hover:text-white/80"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookies"
              className="text-white/45 no-underline transition-colors hover:text-white/80"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
