"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  const scrollToTop = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClasses =
    "text-[rgba(255,255,255,0.85)] text-sm font-medium tracking-wide transition-all duration-200 active:scale-95 active:opacity-80 hover:text-white no-underline";

  return (
    <nav
      className={`fixed top-0 w-full z-[1000] transition-all duration-200 border-b ${scrolled
        ? "bg-black/70 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
        : "bg-transparent border-transparent"
        }`}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Left: Logo + Brand */}
        <Link
          href="/"
          onClick={scrollToTop}
          className="flex items-center gap-2 no-underline cursor-pointer group"
        >
          <Image
            src="/ConvoSatya.png"
            alt="ConvoSatya logo"
            width={32}
            height={32}
            priority
            className="group-hover:scale-105 active:scale-95 transition-transform"
          />
          <span className="text-base sm:text-xl tracking-tight">
            <span className="font-semibold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.08)]">Convo</span>
            <span className="font-bold bg-gradient-to-r from-green-500 to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(34,197,94,0.25)]">Satya</span>
          </span>
        </Link>

        {/* Right: Nav Links */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
          {/* Product dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <button
              onClick={() => setProductOpen((v) => !v)}
              className={`flex items-center gap-1 ${linkClasses} cursor-pointer`}
              aria-expanded={productOpen}
              aria-haspopup="true"
            >
              Product
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${productOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {productOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                <div className="w-60 rounded-xl border border-white/10 bg-black/90 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                  <Link
                    href="/product/faust"
                    onClick={() => setProductOpen(false)}
                    className="block rounded-lg px-3 py-2.5 no-underline transition-colors hover:bg-white/5"
                  >
                    <p className="text-sm font-semibold text-white">FAUST</p>
                    <p className="mt-0.5 text-[12px] text-white/50">
                      AI scam detection
                    </p>
                  </Link>
                  <Link
                    href="/product/osm"
                    onClick={() => setProductOpen(false)}
                    className="block rounded-lg px-3 py-2.5 no-underline transition-colors hover:bg-white/5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">OSM</p>
                        <p className="mt-0.5 text-[12px] text-white/50">
                          One-Man Social Media
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/50">
                        Soon
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/faust-demo" className={linkClasses}>
            Demo
          </Link>
          <Link href="/faq" className={linkClasses}>
            FAQ
          </Link>
          <Link href="/contact" className={linkClasses}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
