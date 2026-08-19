import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import Navbar from "../components/Navbar";
import GlobalBackground from "../components/GlobalBackground";
import RequestAccessModal from "../components/RequestAccessModal";
import SmoothScrollProvider from "../components/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ConvoSatya — AI Scam Detection",
  description: "Real-time AI-powered scam and fraud detection for conversations.",
  verification: {
    google: "-dPguXFB8LIyjt9GtUTYVyzx5VfIOAd0ERz55q39w8s"
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png?v=2",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-transparent" suppressHydrationWarning>
        <GlobalBackground />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <RequestAccessModal />
      </body>
    </html>
  );
}
