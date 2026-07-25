"use client";

import Image from "next/image";
import Link from "next/link";

const navLinkClasses =
  "text-[14px] text-white/75 hover:text-teal-300 no-underline transition-colors duration-200";

const columnHeadingClasses =
  "mt-0 mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/55";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    // If we're already on the home page, just scroll up
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#03050A]"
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

      {/* ===== Columns ===== */}
      <div className="relative mx-auto grid max-w-[1150px] grid-cols-1 gap-x-8 gap-y-10 px-6 py-11 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_1fr]">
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
          <div className="flex flex-col gap-3">
            <Link href="/products/faust" className={navLinkClasses}>
              FAUST
            </Link>
            <Link href="/products/osm" className={navLinkClasses}>
              OSM
            </Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className={columnHeadingClasses}>Company</h4>
          <div className="flex flex-col gap-3">
            <Link href="/team" className={navLinkClasses}>
              Team
            </Link>
            <Link href="/faq" className={navLinkClasses}>
              FAQ
            </Link>
            <Link href="/contact" className={navLinkClasses}>
              Contact
            </Link>
          </div>
        </div>

        {/* Connect */}
        <div>
          <h4 className={columnHeadingClasses}>Connect</h4>
          <div className="flex flex-col gap-3">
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
              X
            </a>
            <a href="mailto:support@convosatya.com" className={navLinkClasses}>
              support@convosatya.com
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
