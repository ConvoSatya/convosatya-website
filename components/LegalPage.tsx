import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export type LegalSection = {
  id: string;
  label: string;
};

export default function LegalPage({
  title,
  lastUpdated,
  sections,
  children,
}: {
  title: string;
  lastUpdated: string;
  sections?: LegalSection[];
  children: React.ReactNode;
}) {
  if (sections && sections.length > 0) {
    return (
      <main className="min-h-screen bg-[#020617] text-white">
        <Navbar />
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-32 sm:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[230px_1fr]">
            <aside className="hidden lg:block">
              <nav className="sticky top-28">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Contents
                </p>
                <ul className="mt-3 space-y-2.5 border-l border-white/10 pl-4 text-sm">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-slate-400 transition hover:text-[#2EC4B6]"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="legal-prose min-w-0 text-[15px] leading-7 text-slate-300">
              {children}
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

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
