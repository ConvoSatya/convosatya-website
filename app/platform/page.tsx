"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Navbar from "@/components/Navbar";

export default function PlatformAccessPage() {
  const reduce = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/request-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          useCase: useCase.trim(),
        }),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Something went wrong. Try again.");
      }
      setIsSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#2EC4B6]/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#2EC4B6]/10";

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#0a0712] text-white">
      {/* ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(46,196,182,0.14),transparent_50%),radial-gradient(circle_at_85%_110%,rgba(59,130,246,0.1),transparent_45%)]" />

      <Navbar />

      <section className="relative flex flex-1 items-center justify-center px-4 pb-16 pt-28">
        {/* soft halo behind the card */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2EC4B6]/[0.07] blur-3xl"
          aria-hidden
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[22.5rem] rounded-[26px] bg-gradient-to-b from-white/15 via-white/5 to-transparent p-px"
        >
          <div className="rounded-[25px] bg-[#17161d]/95 px-6 py-10 text-center shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            {isSuccess ? (
              <>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-500/10">
                  <svg
                    className="h-7 w-7 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h1 className="mt-5 text-[26px] font-bold tracking-[-0.02em]">
                  Request sent
                </h1>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  We&apos;ll email you soon.
                </p>
              </>
            ) : (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <svg
                    className="h-5 w-5 text-[#2EC4B6]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.03 5.91l-2.27 2.27a1.5 1.5 0 0 1-1.06.44H9v1.5a1.5 1.5 0 0 1-1.5 1.5H6v1.5a1.5 1.5 0 0 1-1.5 1.5H3a1.5 1.5 0 0 1-1.5-1.5v-2.69c0-.398.158-.78.44-1.06l6.35-6.35A6 6 0 1 1 21.75 8.25Z"
                    />
                  </svg>
                </div>

                <h1 className="mt-5 text-[26px] font-bold tracking-[-0.02em] sm:text-3xl">
                  Request access
                </h1>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  We&apos;ll email you when you&apos;re approved.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-3 text-left"
                >
                  <input
                    type="text"
                    required
                    aria-label="Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                  <input
                    type="email"
                    required
                    aria-label="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email"
                    className={inputClass}
                  />
                  <input
                    type="text"
                    aria-label="Use case (optional)"
                    value={useCase}
                    onChange={(event) => setUseCase(event.target.value)}
                    placeholder="What will you use it for? (optional)"
                    className={inputClass}
                  />

                  {error && (
                    <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-xs leading-5 text-red-100">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 w-full cursor-pointer rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_10px_30px_-8px_rgba(255,255,255,0.25)] transition hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-[0_14px_36px_-8px_rgba(255,255,255,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending..." : "Request access"}
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
