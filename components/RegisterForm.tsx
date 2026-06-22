"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Check } from "lucide-react";
import GoogleSignInButton from "@/components/GoogleSignInButton";

export default function RegisterForm() {
  const searchParams = useSearchParams();

  const nextPath = searchParams.get("next") || "/";

  const [step, setStep] = useState<"details" | "verify">("details");

  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [pendingId, setPendingId] = useState("");
  const [code, setCode] = useState("");
  const [resendNote, setResendNote] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleStart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError("First and last name are required.");
      return;
    }

    if (!dateOfBirth) {
      setError("Date of birth is required.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (!agreed) {
      setError("Please agree to the Terms and Privacy Policy to continue.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/register/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          date_of_birth: dateOfBirth,
          email: email.trim(),
          password,
          accepted_terms: agreed,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not start registration.");
      }

      setPendingId(data.pending_id);
      setCode("");
      setResendNote(null);
      setStep("verify");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not start registration. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setResendNote(null);

    const trimmed = code.trim();
    if (trimmed.length !== 6) {
      setError("Enter the 6-digit code from your email.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/register/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pending_id: pendingId, code: trimmed }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Verification failed.");
      }

      window.location.href = nextPath;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Verification failed. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResend() {
    setError(null);
    setResendNote(null);

    try {
      const response = await fetch("/api/register/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pending_id: pendingId }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not resend the code.");
      }

      setResendNote("A new code is on its way.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not resend the code."
      );
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#2EC4B6]/60 focus:ring-2 focus:ring-[#2EC4B6]/15";
  const labelClass = "mb-1 block text-[13px] font-medium text-slate-300";

  if (step === "verify") {
    return (
      <div className="w-full max-w-md rounded-[28px] bg-gradient-to-b from-[#2EC4B6]/20 via-white/10 to-transparent p-px shadow-2xl shadow-black/50">
      <div className="rounded-[27px] border border-white/10 bg-[#070d18]/95 p-7 backdrop-blur">
        <div className="mb-6">
          <div className="mb-4 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
            Verify email
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            Check your email
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            We sent a 6-digit code to{" "}
            <span className="font-medium text-slate-200">{email}</span>. Enter it
            below to finish creating your account.
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className={labelClass}>Verification code</label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              className={`${fieldClass} text-center text-2xl tracking-[0.5em]`}
              maxLength={6}
              required
              autoFocus
            />
          </div>

          {error && (
            <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
              <p className="leading-6">{error}</p>
            </div>
          )}

          {resendNote && (
            <div className="rounded-2xl border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 p-4 text-sm text-[#7af0e5]">
              <p className="leading-6">{resendNote}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Verifying..." : "Verify and create account"}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={handleResend}
            disabled={isSubmitting}
            className="font-medium text-[#2EC4B6] transition hover:text-[#5bd8cd] disabled:opacity-60"
          >
            Resend code
          </button>
          <button
            type="button"
            onClick={() => {
              setStep("details");
              setError(null);
              setResendNote(null);
            }}
            className="text-slate-400 transition hover:text-white"
          >
            Use a different email
          </button>
        </div>
      </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl rounded-[28px] bg-gradient-to-b from-[#2EC4B6]/20 via-white/10 to-transparent p-px shadow-2xl shadow-black/50">
    <div className="grid overflow-hidden rounded-[27px] border border-white/10 bg-[#070d18]/95 backdrop-blur lg:grid-cols-[0.82fr_1fr]">
      {/* Left brand panel (desktop only) */}
      <div className="relative hidden flex-col justify-center overflow-hidden border-r border-white/10 bg-gradient-to-br from-[#06231f] via-[#04141a] to-black p-7 lg:flex">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#2EC4B6]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <h2 className="text-2xl font-bold leading-tight text-white">
            One account for everything we build.
          </h2>

          <ul className="mt-5 space-y-3">
            {[
              "OSM — your private AI discussion feed",
              "FAUST — conversational scam detection demo",
              "Your data stays in your control",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2EC4B6]/15 text-[#2EC4B6]">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right form panel */}
      <div className="p-5 sm:p-7">
        <div className="mb-3">
          <div className="mb-2 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-3.5 py-1 text-xs font-medium text-[#2EC4B6]">
            Create account
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Join ConvoSatya
          </h1>
        </div>

        <GoogleSignInButton next={nextPath} label="Sign up with Google" />

        <div className="my-2.5 flex items-center gap-3 text-xs uppercase tracking-wide text-slate-500">
          <span className="h-px flex-1 bg-white/10" />
          or
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleStart} className="space-y-2.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>First name</label>
              <input
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Last name</label>
              <input
                type="text"
                autoComplete="family-name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Last name"
                className={fieldClass}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Date of birth</label>
              <input
                type="date"
                autoComplete="bday"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                max={new Date().toISOString().split("T")[0]}
                className={`${fieldClass} [color-scheme:dark]`}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Username</label>
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="username"
                className={fieldClass}
                required
                minLength={3}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className={`${fieldClass} pr-11`}
                required
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-100">
              <p className="leading-5">{error}</p>
            </div>
          )}

          <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-400">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#2EC4B6]"
            />
            <span>
              I am at least 18 and agree to the{" "}
              <Link
                href="/terms"
                target="_blank"
                className="font-medium text-[#2EC4B6] hover:text-[#5bd8cd]"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="font-medium text-[#2EC4B6] hover:text-[#5bd8cd]"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending code..." : "Continue"}
          </button>
        </form>

        <p className="mt-2.5 text-center text-sm leading-5 text-slate-400">
          Already have an account?{" "}
          <Link
            href={`/login?next=${encodeURIComponent(nextPath)}`}
            className="font-semibold text-[#2EC4B6] hover:text-[#5bd8cd]"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
    </div>
  );
}
