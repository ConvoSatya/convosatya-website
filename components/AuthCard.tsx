"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import DateOfBirthInput from "@/components/DateOfBirthInput";

export type AuthCardView =
  | "signup-start"
  | "signup-details"
  | "signup-verify"
  | "login";

function GoogleGIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.89 2.68-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.97 10.72A5.41 5.41 0 0 1 3.69 9c0-.6.1-1.18.28-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.47.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/35";
const labelClass = "mb-1 block text-xs font-medium text-white/60";
const primaryButtonClass =
  "w-full cursor-pointer rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60";

export default function AuthCard({
  mode = "signup",
  next = "/",
  initialEmail = "",
  startTitle = "Create your account",
  startSubtitle = "Sign up in seconds and dive in.",
  requestedView = null,
  onViewChange,
}: {
  mode?: "signup" | "login";
  next?: string;
  initialEmail?: string;
  startTitle?: string;
  startSubtitle?: string;
  /** Lets a parent open a specific view (e.g. a topbar Sign up button). */
  requestedView?: {
    view: "signup-start" | "signup-details" | "login";
    id: number;
  } | null;
  onViewChange?: (view: AuthCardView) => void;
}) {
  const reduce = useReducedMotion();

  const [view, setView] = useState<AuthCardView>(
    mode === "login"
      ? "login"
      : initialEmail
      ? "signup-details"
      : "signup-start"
  );
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [email, setEmail] = useState(initialEmail);
  // True when the email came from the start-step input (or ?email=), so the
  // details form shows it locked; false when details opened directly.
  const [emailPrefilled, setEmailPrefilled] = useState(Boolean(initialEmail));
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [wishlistFaust, setWishlistFaust] = useState(false);
  const [pendingId, setPendingId] = useState("");
  const [code, setCode] = useState("");
  const [resendNote, setResendNote] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const emailLooksValid = /^\S+@\S+\.\S+$/.test(email.trim());
  const googleHref = `/api/auth/google/start?next=${encodeURIComponent(next)}`;

  useEffect(() => {
    if (!requestedView) return;
    setFormError(null);
    if (requestedView.view === "signup-details") {
      setEmailPrefilled(false);
    }
    if (requestedView.view === "signup-start") {
      setShowEmailInput(false);
    }
    setView(requestedView.view);
  }, [requestedView]);

  useEffect(() => {
    onViewChange?.(view);
  }, [view, onViewChange]);

  function goTo(nextView: AuthCardView) {
    setFormError(null);
    setResendNote(null);
    setView(nextView);
  }

  function continueWithEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailLooksValid) return;
    setFormError(null);
    setEmailPrefilled(true);
    setView("signup-details");
  }

  async function submitDetails(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!emailLooksValid) {
      setFormError("Enter a valid email address.");
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setFormError("First and last name are required.");
      return;
    }
    if (!dateOfBirth) {
      setFormError("Date of birth is required.");
      return;
    }
    if (password.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }
    if (!agreed) {
      setFormError("Please agree to the Terms and Privacy Policy to continue.");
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
          wishlist_faust: wishlistFaust,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not start registration.");
      }
      setPendingId(data.pending_id);
      setCode("");
      setResendNote(null);
      setView("signup-verify");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Could not start registration. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setResendNote(null);

    const trimmed = code.trim();
    if (trimmed.length !== 6) {
      setFormError("Enter the 6-digit code from your email.");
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
      window.location.href = next;
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Verification failed. Try again."
      );
      setIsSubmitting(false);
    }
  }

  async function resendCode() {
    setFormError(null);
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
      setFormError(
        err instanceof Error ? err.message : "Could not resend the code."
      );
    }
  }

  async function submitLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      if (!response.ok) {
        throw new Error("Wrong username or password.");
      }
      window.location.href = next;
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Sign in failed. Try again."
      );
      setIsSubmitting(false);
    }
  }

  const title =
    view === "signup-start"
      ? startTitle
      : view === "signup-details"
      ? "Almost there"
      : view === "signup-verify"
      ? "Check your email"
      : "Welcome back";

  const subtitle =
    view === "signup-start" ? (
      startSubtitle
    ) : view === "signup-details" ? (
      "A few details and your account is ready."
    ) : view === "signup-verify" ? (
      <>
        Enter the 6-digit code we sent to{" "}
        <span className="font-medium text-white/85">{email}</span>.
      </>
    ) : (
      "Sign in to continue where you left off."
    );

  return (
    <motion.div
      layout={!reduce}
      transition={{ layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      className={`w-full rounded-[24px] bg-[#232228] px-5 py-8 text-center shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] sm:px-6 ${
        view === "signup-details"
          ? "max-w-[24rem] sm:max-w-[26rem] sm:py-8"
          : "max-w-[20rem] sm:max-w-[22rem] sm:py-10"
      }`}
    >
      <motion.div
        key={view}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h1 className="text-[26px] font-bold tracking-[-0.02em] sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2 text-sm leading-6 text-white/60">{subtitle}</p>

        {view === "signup-start" && (
          <>
            <a
              href={googleHref}
              className="relative mt-7 flex w-full items-center justify-center rounded-xl bg-white px-12 py-3 text-sm font-medium text-slate-900 no-underline transition hover:bg-slate-200"
            >
              <span className="absolute left-4 flex items-center">
                <GoogleGIcon />
              </span>
              Continue with Google
            </a>

            <div className="my-5 flex items-center justify-center" aria-hidden>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
                or
              </span>
            </div>

            {showEmailInput ? (
              <form onSubmit={continueWithEmail}>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50">
                    <MailIcon />
                  </span>
                  <input
                    type="email"
                    autoFocus
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    className="w-full rounded-xl border border-white/15 bg-transparent py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-white/35"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!emailLooksValid}
                  className={`mt-3 w-full cursor-pointer rounded-xl px-5 py-3 text-sm font-medium transition ${
                    emailLooksValid
                      ? "bg-white text-slate-900 hover:bg-slate-200"
                      : "cursor-not-allowed bg-white/40 text-slate-900/80"
                  }`}
                >
                  Continue
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowEmailInput(true)}
                className="relative flex w-full cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-transparent px-12 py-3 text-sm font-medium text-white/60 transition hover:border-white/30 hover:text-white"
              >
                <span className="absolute left-4 flex items-center">
                  <MailIcon />
                </span>
                Continue with email
              </button>
            )}

            <p className="mx-auto mt-6 max-w-[230px] text-[11px] leading-4 text-white/35">
              By continuing, you agree with the{" "}
              <Link
                href="/terms"
                className="font-medium text-white/60 no-underline hover:text-white"
              >
                Terms
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-white/60 no-underline hover:text-white"
              >
                Privacy Policy
              </Link>
            </p>

            <p className="mt-4 text-xs text-white/45">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => goTo("login")}
                className="cursor-pointer font-semibold text-white/75 transition hover:text-white"
              >
                Sign in
              </button>
            </p>
          </>
        )}

        {view === "signup-details" && (
          <form onSubmit={submitDetails} className="mt-6 space-y-3 text-left">
            {emailPrefilled ? (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                <span className="truncate text-sm text-white">{email}</span>
                <button
                  type="button"
                  onClick={() => {
                    goTo("signup-start");
                    setShowEmailInput(true);
                  }}
                  className="shrink-0 cursor-pointer text-xs font-semibold text-white/60 transition hover:text-white"
                >
                  Change
                </button>
              </div>
            ) : (
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>First name</label>
                <input
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  placeholder="First name"
                  className={inputClass}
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
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Date of birth</label>
              <DateOfBirthInput
                value={dateOfBirth}
                onChange={setDateOfBirth}
                selectClassName="w-full rounded-xl border border-white/15 bg-[#232228] px-2.5 py-2.5 text-sm text-white outline-none transition focus:border-white/35"
              />
              <p className="mt-1 text-[11px] leading-4 text-white/35">
                We don&apos;t publicly show your data.
              </p>
            </div>

            <div>
              <label className={labelClass}>Username</label>
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="username"
                className={inputClass}
                required
                minLength={3}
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
                  className={`${inputClass} pr-11`}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-white/40 transition hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {formError && (
              <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-xs leading-5 text-red-100">
                {formError}
              </div>
            )}

            <label className="flex items-start gap-2.5 text-[11px] leading-4 text-white/45">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-white"
              />
              <span>
                I am at least 18 and agree with the{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="font-medium text-white/70 no-underline hover:text-white"
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  className="font-medium text-white/70 no-underline hover:text-white"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-[11px] leading-4 text-white/45">
              <input
                type="checkbox"
                checked={wishlistFaust}
                onChange={(event) => setWishlistFaust(event.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-white"
              />
              <span>
                Add me to the Faust wishlist &mdash; get an early heads-up when
                Faust launches.
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButtonClass}
            >
              {isSubmitting ? "Sending code..." : "Sign up"}
            </button>

            <p className="text-center text-xs text-white/45">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => goTo("login")}
                className="cursor-pointer font-semibold text-white/75 transition hover:text-white"
              >
                Sign in
              </button>
            </p>
          </form>
        )}

        {view === "signup-verify" && (
          <form onSubmit={submitCode} className="mt-6 space-y-3">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              autoFocus
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, ""))
              }
              placeholder="000000"
              className="w-full rounded-xl border border-white/15 bg-transparent px-3.5 py-3 text-center text-lg tracking-[0.5em] text-white placeholder:text-white/25 outline-none transition focus:border-white/35"
            />

            {formError && (
              <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-left text-xs leading-5 text-red-100">
                {formError}
              </div>
            )}
            {resendNote && (
              <p className="text-xs text-white/55">{resendNote}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButtonClass}
            >
              {isSubmitting ? "Verifying..." : "Verify"}
            </button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => goTo("signup-details")}
                className="cursor-pointer text-white/45 transition hover:text-white"
              >
                &larr; Back
              </button>
              <button
                type="button"
                onClick={resendCode}
                className="cursor-pointer text-white/45 transition hover:text-white"
              >
                Resend code
              </button>
            </div>
          </form>
        )}

        {view === "login" && (
          <>
            <a
              href={googleHref}
              className="relative mt-7 flex w-full items-center justify-center rounded-xl bg-white px-12 py-3 text-sm font-medium text-slate-900 no-underline transition hover:bg-slate-200"
            >
              <span className="absolute left-4 flex items-center">
                <GoogleGIcon />
              </span>
              Continue with Google
            </a>

            <div className="my-5 flex items-center justify-center" aria-hidden>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
                or
              </span>
            </div>

            <form onSubmit={submitLogin} className="space-y-3 text-left">
              <div>
                <label className={labelClass}>Username</label>
                <input
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Enter username"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    className={`${inputClass} pr-11`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-white/40 transition hover:text-white"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {formError && (
                <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-xs leading-5 text-red-100">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={primaryButtonClass}
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="mt-4 text-xs text-white/45">
              Need an account?{" "}
              <button
                type="button"
                onClick={() => goTo("signup-start")}
                className="cursor-pointer font-semibold text-white/75 transition hover:text-white"
              >
                Create one
              </button>
            </p>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
