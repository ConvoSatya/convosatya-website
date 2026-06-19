import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LegalPage({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 pb-24 pt-32 sm:px-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>

        <div className="legal-prose mt-10 text-[15px] leading-7 text-slate-300">
          {children}
        </div>
      </section>
      <Footer />
    </main>
  );
}
