"use client";

import Link from "next/link";

/** OSM-only footer: minimal centered rows, character.ai style. */
export default function OsmFooter() {
  return (
    <footer id="contact" className="bg-[#18181b] px-6 pb-10 pt-16">
      {/* legal links */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <Link
          href="/blog"
          className="text-[13px] text-white/45 no-underline transition-colors hover:text-white/75"
        >
          Guide
        </Link>
        <Link
          href="/faq"
          className="text-[13px] text-white/45 no-underline transition-colors hover:text-white/75"
        >
          FAQ
        </Link>
        <Link
          href="/cookies"
          className="text-[13px] text-white/45 no-underline transition-colors hover:text-white/75"
        >
          Cookie Policy
        </Link>
        <Link
          href="/privacy"
          className="text-[13px] text-white/45 no-underline transition-colors hover:text-white/75"
        >
          Privacy Policy
        </Link>
        <Link
          href="/terms"
          className="text-[13px] text-white/45 no-underline transition-colors hover:text-white/75"
        >
          Terms of Service
        </Link>
        <a
          href="mailto:support@convosatya.com"
          className="text-[13px] text-white/45 no-underline transition-colors hover:text-white/75"
        >
          support@convosatya.com
        </a>
      </div>

      {/* copyright */}
      <p className="mt-6 text-center text-[12px] text-white/30">
        &copy; 2026 ConvoSatya. All rights reserved.
      </p>
    </footer>
  );
}
