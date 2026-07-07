"use client";

import Image from "next/image";
import Link from "next/link";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
    </svg>
  );
}

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.15c-3.2.7-3.87-1.38-3.87-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.19 1.78 1.19 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.19 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.24 2H21.5l-7.12 8.14L22.75 22h-6.56l-5.14-6.71L5.17 22H1.91l7.61-8.7L1.25 2h6.72l4.64 6.14L18.24 2Zm-1.14 17.91h1.81L6.99 3.99H5.05l12.05 15.92Z" />
    </svg>
  );
}

const navLinkClasses =
  "text-[14px] text-white/60 hover:text-white no-underline transition-colors";

const socialLinkClasses =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:border-teal-400/50 hover:bg-teal-400/10 hover:text-teal-300";

const columnHeadingClasses =
  "mt-0 mb-5 text-[11px] font-medium uppercase tracking-[0.3em] text-white/35";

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
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#02050A]"
    >
      {/* ambient glow behind the closing statement */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem]"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 50% 0%, rgba(45,212,191,0.08), transparent 70%)",
        }}
      />

      

      {/* ===== Columns ===== */}
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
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

          <p className="mt-4 max-w-[250px] text-[14px] leading-relaxed text-white/55">
            Human-centered AI for conversations that protect people, deepen
            thinking, and keep users in control.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/company/convosatya/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ConvoSatya LinkedIn"
              className={socialLinkClasses}
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://github.com/ConvoSatya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ConvoSatya GitHub"
              className={socialLinkClasses}
            >
              <GitHubIcon />
            </a>
            <a
              href="https://x.com/convosatya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ConvoSatya on X"
              className={socialLinkClasses}
            >
              <XIcon />
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className={columnHeadingClasses}>Products</h4>
          <div className="flex flex-col gap-3">
            <Link href="/products/faust" className={`${navLinkClasses} group`}>
              FAUST
              <span className="block text-[12px] text-white/35 transition-colors group-hover:text-white/55">
                For conversations that need protection
              </span>
            </Link>
            <Link href="/products/osm" className={`${navLinkClasses} group`}>
              OSM
              <span className="block text-[12px] text-white/35 transition-colors group-hover:text-white/55">
                For ideas that need conversation
              </span>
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
            <Link href="/careers" className={navLinkClasses}>
              Careers
            </Link>
            <Link href="/faq" className={navLinkClasses}>
              FAQ
            </Link>
            <Link href="/contact" className={navLinkClasses}>
              Contact
            </Link>
          </div>
        </div>

        {/* Get in touch */}
        <div>
          <h4 className={columnHeadingClasses}>Get in Touch</h4>
          <div className="flex flex-col gap-3">
            <a
              href="mailto:support@convosatya.com"
              className="text-[14px] text-white/60 no-underline transition-colors hover:text-white"
            >
              support@convosatya.com
            </a>
            <button
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-access-modal"))
              }
              className="cursor-pointer text-left text-[14px] text-teal-400 transition-colors hover:text-teal-300"
            >
              Request Early Access →
            </button>

            {/* Partners */}
            <div className="mt-4">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-white/35">
                part of
              </p>
              <div className="flex items-center gap-4">
                <Image
                  src="/nvidia.png"
                  alt="NVIDIA Inception Program"
                  width={501}
                  height={217}
                  className="h-9 w-auto"
                />
                <span className="h-6 w-px bg-white/15" aria-hidden />
                <a
                  href="https://startups.aws.com/showcase/startup-details/b4af80c2-d21f-4762-9d5b-612733592079"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ConvoSatya on AWS Startups"
                  className="opacity-90 transition-opacity hover:opacity-100"
                >
                  {/* Two clipped copies: white "aws" wordmark on top, original
                      orange smile on the bottom, so the logo reads on dark. */}
                  <span className="relative inline-block h-[30px] w-[45px]">
                    <Image
                      src="/convosatya-landing-assets/aws.png"
                      alt="AWS Startups"
                      fill
                      sizes="45px"
                      className="object-contain brightness-0 invert"
                      style={{ clipPath: "inset(0 0 41% 0)" }}
                    />
                    <Image
                      src="/convosatya-landing-assets/aws.png"
                      alt=""
                      aria-hidden
                      fill
                      sizes="45px"
                      className="object-contain"
                      style={{ clipPath: "inset(59% 0 0 0)" }}
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="relative border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-[13px] sm:flex-row">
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
