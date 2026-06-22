"use client";

import { FormEvent, useState } from "react";
import Navbar from "@/components/Navbar";

export default function PlatformAccessPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent("ConvoSatya Platform Access Request");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:support@convosatya.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#2EC4B6]/60 focus:ring-2 focus:ring-[#2EC4B6]/15";
  const labelClass = "mb-1.5 block text-[13px] font-medium text-slate-300";
  const requiredMark = <span className="text-[#2EC4B6]"> *</span>;

  return (
    <main className="relative flex h-screen flex-col overflow-hidden bg-[#020617] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />

      <Navbar />

      <section className="flex flex-1 items-center justify-center overflow-hidden px-6 py-6">
        <div className="w-full max-w-2xl rounded-[28px] bg-gradient-to-b from-[#2EC4B6]/20 via-white/10 to-transparent p-px shadow-2xl shadow-black/50">
          <div className="rounded-[27px] border border-white/10 bg-[#070d18]/95 p-7 backdrop-blur sm:p-9">
            <div className="mb-5">
              <div className="mb-3 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-3.5 py-1 text-xs font-medium text-[#2EC4B6]">
                Early Platform Access
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                Request access to ConvoSatya
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Tell us who you are and how you would like to evaluate the
                platform. We&apos;ll review and provide credentials if approved.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Name{requiredMark}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Email{requiredMark}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Organization{" "}
                  <span className="text-slate-500">(optional)</span>
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(event) => setOrganization(event.target.value)}
                  placeholder="Company, university, or team"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  What would you like to evaluate?{requiredMark}
                </label>
                <textarea
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Briefly describe your interest in ConvoSatya or FAUST."
                  className={`${fieldClass} h-20 resize-none`}
                />
              </div>

              {submitted && (
                <div className="rounded-xl border border-[#2EC4B6]/40 bg-[#2EC4B6]/10 p-3 text-sm text-[#8BE3DA]">
                  Your email client should open with the request details. Send
                  the email to complete the request.
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#2EC4B6] px-4 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-[#2EC4B6]/20 transition hover:bg-[#5bd8cd]"
              >
                Request access
              </button>
            </form>

            <p className="mt-5 border-t border-white/10 pt-4 text-center text-xs leading-5 text-slate-500">
              Already approved? Use the Demo link to sign in. Need more usage?
              Submit another request mentioning your username.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
