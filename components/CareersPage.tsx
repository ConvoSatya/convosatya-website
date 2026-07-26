export default function CareersPage() {
  return (
    <main className="min-h-screen bg-[#15110f] px-6 py-24 text-[#f6f1ea]">
      <section className="mx-auto max-w-4xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#f08040]">
          Careers at ConvoSatya
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
          Help us build safer, more meaningful digital conversations.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#b8aea5]">
          We are not actively hiring at the moment, but we are always interested
          in meeting thoughtful people working across AI, safety, design, and
          human-centered technology.
        </p>

        <a
          href="mailto:contact@convosatya.com"
          className="mt-10 inline-flex rounded-full bg-[#f08040] px-6 py-3 font-semibold text-[#21130b] transition hover:bg-[#f39a61]"
        >
          Get in touch
        </a>
      </section>
    </main>
  );
}