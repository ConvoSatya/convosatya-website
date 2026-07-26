import type { Metadata } from "next";
import Link from "next/link";
import "./blog-scope.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.convosatya.com"),
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="blog-scope">
      <header className="blog-topbar">
        <Link href="/blog" className="blog-wordmark">
          ConvoSatya <span>Guide</span>
        </Link>
        <span className="blog-topbar__sep" aria-hidden="true">|</span>
        <Link href="/products/osm" className="blog-toplink">
          Back to OSM
        </Link>
      </header>

      {children}

      <footer className="blog-footer">
        <span className="blog-footer__copy">© 2026 ConvoSatya</span>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href="mailto:support@convosatya.com">support@convosatya.com</a>
      </footer>
    </div>
  );
}
