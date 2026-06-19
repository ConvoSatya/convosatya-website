"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");

  const pathname = usePathname();
  // Send users back to the area they signed in from: OSM, FAUST, or
  // wherever they were (landing for "/"). Falls back to landing on auth pages.
  const authNext = (() => {
    const p = pathname || "/";
    if (p.startsWith("/osm") || p.startsWith("/products/osm")) return "/osm";
    if (p.startsWith("/faust") || p.startsWith("/products/faust")) return "/faust-demo";
    if (
      p.startsWith("/login") ||
      p.startsWith("/register") ||
      p.startsWith("/choose-username") ||
      p.startsWith("/admin")
    )
      return "/";
    return p;
  })();
  const loginHref = `/login?next=${encodeURIComponent(authNext)}`;
  const registerHref = `/register?next=${encodeURIComponent(authNext)}`;

  const scrollToTop = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  async function handleLogout() {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // ignore network errors; still send the user home
    }
    window.location.href = "/";
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/session", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          setLoggedIn(Boolean(data.loggedIn));
          setAvatarUrl(typeof data.avatar_url === "string" ? data.avatar_url : "");
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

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

        {/* Right: Nav */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
          {/* Product dropdown (hover reveals FAUST + OSM) */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="inline-flex cursor-pointer items-center gap-1 bg-transparent text-[rgba(255,255,255,0.85)] text-sm font-medium tracking-wide transition-all duration-200 hover:text-white no-underline"
            >
              Product
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* pt-3 keeps a hover bridge between the trigger and the menu */}
            <div className="invisible absolute right-0 top-full z-50 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="min-w-[220px] overflow-hidden rounded-2xl border border-white/10 bg-black/80 p-2 shadow-2xl shadow-black/40 backdrop-blur-md">
                <Link
                  href="/products/faust"
                  className="block rounded-xl px-4 py-2.5 transition hover:bg-white/10 no-underline"
                >
                  <span className="block text-sm font-medium text-white">FAUST</span>
                  <span className="block text-xs text-slate-400">
                    Conversational scam detection demo
                  </span>
                </Link>
                <Link
                  href="/products/osm"
                  className="block rounded-xl px-4 py-2.5 transition hover:bg-white/10 no-underline"
                >
                  <span className="block text-sm font-medium text-white">OSM</span>
                  <span className="block text-xs text-slate-400">
                    Your private AI discussion feed
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* User menu (hover reveals auth actions) */}
          <div className="group relative">
            <button
              type="button"
              aria-label="Account menu"
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/15 text-[rgba(255,255,255,0.85)] transition hover:border-white/30 hover:text-white"
            >
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt="Account"
                  className="h-full w-full object-cover"
                />
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
                </svg>
              )}
            </button>

            <div className="invisible absolute right-0 top-full z-50 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="min-w-[180px] overflow-hidden rounded-2xl border border-white/10 bg-black/80 p-2 shadow-2xl shadow-black/40 backdrop-blur-md">
                {loggedIn ? (
                  <>
                    <Link href="/account" className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white no-underline">
                      Account
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white no-underline"
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href={loginHref} className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white no-underline">
                      Login
                    </Link>
                    <Link href={registerHref} className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white no-underline">
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
