"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import DateOfBirthInput from "@/components/DateOfBirthInput";
import GoogleSignInButton from "@/components/GoogleSignInButton";

export type AuthCardView =
  | "signup-start"
  | "signup-details"
  | "signup-verify"
  | "login"
  | "forgot-password"
  | "reset-password";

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

function getSignupUsernameError(value: string): string | null {
  const username = value.trim();

  if (!username) {
    return "Username is required.";
  }

  if (username.length < 3) {
    return "Username must be at least 3 characters.";
  }

  if (username.length > 20) {
    return "Username must be 20 characters or fewer.";
  }

  if (!/^[a-z0-9_]+$/.test(username)) {
    return "Username can only contain lowercase letters, numbers, and underscores.";
  }

  if (username.startsWith("_") || username.endsWith("_")) {
    return "Username cannot start or end with an underscore.";
  }

  return null;
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/35";
const loginInputClass =
  "w-full rounded-xl border border-white/20 bg-white/[0.03] px-3.5 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-teal-400/60";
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
    mode === "login" ? "login" : "signup-start"
  );

  const [showEmailInput, setShowEmailInput] = useState(
    Boolean(initialEmail)
  );
  const [email, setEmail] = useState(initialEmail);
  // True when the email came from the start-step input (or ?email=), so the
  // details form shows it locked; false when details opened directly.
  const [emailPrefilled, setEmailPrefilled] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginIdentifier, setLoginIdentifier] = useState(mode === "login" ? initialEmail : "");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [wishlistFaust, setWishlistFaust] = useState(false);
  const [pendingId, setPendingId] = useState("");
  const [code, setCode] = useState("");
  const [resendNote, setResendNote] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [loginNotice, setLoginNotice] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetNote, setResetNote] = useState<string | null>(null);

  const emailLooksValid = /^\S+@\S+\.\S+$/.test(email.trim());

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

    if (nextView !== "login") {
      setLoginNotice(null);
    }

    setView(nextView);
  }

  async function continueWithEmail(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!emailLooksValid || isSubmitting) {
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    setFormError(null);
    setLoginNotice(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/auth/email-status",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
          body: JSON.stringify({
            email: normalizedEmail,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data?.message ||
            "Could not check this email. Please try again."
        );
      }

      setEmail(normalizedEmail);

      if (data.exists) {
        setLoginIdentifier(normalizedEmail);

        // Do not carry a password typed in another view.
        setPassword("");

        setLoginNotice(
          "An account already exists with this email. Sign in to continue."
        );

        setView("login");
        return;
      }

      setEmailPrefilled(true);
      setView("signup-details");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Could not check this email. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitDetails(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    setUsernameError(null);

    const normalizedUsername = username.trim().toLowerCase();
    const usernameValidationError = getSignupUsernameError(normalizedUsername);

    if (usernameValidationError) {
      setUsernameError(usernameValidationError);
      return;
    }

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
          username: normalizedUsername,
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
        const message =
          data?.message ||
          "Could not start registration.";

        const normalizedMessage =
          message.toLowerCase();

        if (
          normalizedMessage.includes("email") &&
          normalizedMessage.includes("already exists")
        ) {
          const normalizedEmail =
            email.trim().toLowerCase();

          setLoginIdentifier(normalizedEmail);
          setPassword("");

          setLoginNotice(
            "An account already exists with this email. Sign in to continue."
          );

          setView("login");
          return;
        }

        if (normalizedMessage.includes("username")) {
          setUsernameError(message);
          return;
        }

        throw new Error(message);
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
        body: JSON.stringify({
          identifier: loginIdentifier.trim().toLowerCase(),
          password,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data?.message || "Wrong email, username, or password."
        );
      }

      window.location.href = next;
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Sign in failed. Try again."
      );
      setIsSubmitting(false);
    }
  }

  function openForgotPassword() {
    const loginValue = loginIdentifier.trim().toLowerCase();

    setResetEmail(loginValue.includes("@") ? loginValue : "");
    setResetCode("");
    setNewPassword("");
    setConfirmNewPassword("");
    setResetNote(null);
    setFormError(null);
    setView("forgot-password");
  }


  async function submitPasswordResetStart(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const normalizedEmail = resetEmail.trim().toLowerCase();

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setFormError("Enter a valid email address.");
      return;
    }

    setFormError(null);
    setResetNote(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/password-reset/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          email: normalizedEmail,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data?.message || "Could not start password reset."
        );
      }

      setResetEmail(normalizedEmail);
      setResetCode("");
      setResetNote(data.message);
      setView("reset-password");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Could not start password reset."
      );
    } finally {
      setIsSubmitting(false);
    }
  }


  async function submitPasswordResetComplete(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (resetCode.length !== 6) {
      setFormError("Enter the 6-digit code from your email.");
      return;
    }

    if (newPassword.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/password-reset/complete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          email: resetEmail.trim().toLowerCase(),
          code: resetCode,
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data?.message || "Could not reset password."
        );
      }

      setLoginIdentifier(resetEmail.trim().toLowerCase());
      setPassword("");
      setLoginNotice(
        "Your password has been reset. Sign in with your new password."
      );

      setResetCode("");
      setNewPassword("");
      setConfirmNewPassword("");
      setView("login");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Could not reset password."
      );
    } finally {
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
      : view === "forgot-password"
      ? "Reset your password"
      : view === "reset-password"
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
    ) : view === "forgot-password" ? (
      "Enter the email connected to your ConvoSatya account."
    ) : view === "reset-password" ? (
      <>
        Enter the code sent to{" "}
        <span className="font-medium text-white/85">{resetEmail}</span>.
      </>
    ) : null;

  return (
    <motion.div
      layout={!reduce}
      transition={{ layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      className={`w-full rounded-[24px] px-5 py-8 text-center shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] sm:px-6 ${
        view === "login" ? "border border-white/12" : ""
      } bg-[#232228] ${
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

        {subtitle && (
          <p className="mt-2 text-sm leading-6 text-white/60">{subtitle}</p>
        )}

        {view === "signup-start" && (
          <>
            <div className="mt-7">
              <GoogleSignInButton next={next} />
            </div>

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
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setFormError(null);
                    }}
                    placeholder="Your email address"
                    className="w-full rounded-xl border border-white/15 bg-transparent py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-white/35"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!emailLooksValid || isSubmitting}
                  className={`mt-3 w-full cursor-pointer rounded-xl px-5 py-3 text-sm font-medium transition ${
                    emailLooksValid && !isSubmitting
                      ? "bg-white text-slate-900 hover:bg-slate-200"
                      : "cursor-not-allowed bg-white/40 text-slate-900/80"
                  }`}
                >
                  {isSubmitting ? "Checking..." : "Continue"}
                </button>
                {formError && (
                  <div className="mt-3 rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-left text-xs leading-5 text-red-100">
                    {formError}
                  </div>
                )}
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
                onChange={(event) => {
                  const nextUsername = event.target.value.toLowerCase();

                  setUsername(nextUsername);
                  setUsernameError(
                    nextUsername
                      ? getSignupUsernameError(nextUsername)
                      : null
                  );
                  setFormError(null);
                }}
                placeholder="username"
                className={`${inputClass} ${
                  usernameError ? "border-red-400/60" : ""
                }`}
                required
                minLength={3}
                maxLength={20}
                pattern="[a-z0-9_]+"
              />

              <p className="mt-1 text-[11px] leading-4 text-white/35">
                Lowercase letters, numbers, and underscores only.
              </p>

              {usernameError && (
                <p className="mt-1 text-[11px] leading-4 text-red-200">
                  {usernameError}
                </p>
              )}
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

        {view === "forgot-password" && (
          <form
            onSubmit={submitPasswordResetStart}
            className="mt-6 space-y-4 text-left"
          >
            <div>
              <label className={labelClass}>Email</label>

              <input
                type="email"
                autoComplete="email"
                value={resetEmail}
                onChange={(event) => {
                  setResetEmail(event.target.value);
                  setFormError(null);
                }}
                placeholder="you@example.com"
                className={loginInputClass}
                required
                autoFocus
              />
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
              {isSubmitting ? "Sending code..." : "Send reset code"}
            </button>

            <button
              type="button"
              onClick={() => goTo("login")}
              className="w-full cursor-pointer text-center text-xs font-medium text-white/50 transition hover:text-white"
            >
              Back to sign in
            </button>
          </form>
        )}

        {view === "reset-password" && (
          <form
            onSubmit={submitPasswordResetComplete}
            className="mt-6 space-y-4 text-left"
          >
            {resetNote && (
              <div className="rounded-xl border border-teal-300/25 bg-teal-400/10 p-3 text-xs leading-5 text-teal-50">
                {resetNote}
              </div>
            )}

            <div>
              <label className={labelClass}>Reset code</label>

              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={resetCode}
                onChange={(event) =>
                  setResetCode(
                    event.target.value.replace(/\D/g, "")
                  )
                }
                placeholder="000000"
                className="w-full rounded-xl border border-white/15 bg-transparent px-3.5 py-3 text-center text-lg tracking-[0.5em] text-white outline-none transition focus:border-white/35"
                required
                autoFocus
              />
            </div>

            <div>
              <label className={labelClass}>New password</label>

              <input
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(event) =>
                  setNewPassword(event.target.value)
                }
                placeholder="At least 8 characters"
                className={loginInputClass}
                minLength={8}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Confirm new password</label>

              <input
                type="password"
                autoComplete="new-password"
                value={confirmNewPassword}
                onChange={(event) =>
                  setConfirmNewPassword(event.target.value)
                }
                placeholder="Enter the password again"
                className={loginInputClass}
                minLength={8}
                required
              />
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
              {isSubmitting ? "Resetting..." : "Reset password"}
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={async () => {
                setFormError(null);
                setResetNote(null);

                try {
                  const response = await fetch(
                    "/api/password-reset/start",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        email: resetEmail,
                      }),
                    }
                  );

                  const data = await response.json();

                  if (!response.ok || !data.ok) {
                    throw new Error(
                      data?.message || "Could not resend code."
                    );
                  }

                  setResetCode("");
                  setResetNote("A new reset code has been sent.");
                } catch (error) {
                  setFormError(
                    error instanceof Error
                      ? error.message
                      : "Could not resend code."
                  );
                }
              }}
              className="w-full cursor-pointer text-center text-xs font-medium text-white/50 transition hover:text-white"
            >
              Resend code
            </button>
          </form>
        )}

        {view === "login" && (
          <>
            <div className="mt-7">
              <GoogleSignInButton next={next} />
            </div>

            <div className="my-5 flex items-center justify-center gap-3" aria-hidden>
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
                Login
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            {loginNotice && (
              <div className="mb-4 rounded-xl border border-teal-300/25 bg-teal-400/10 p-3 text-left text-xs leading-5 text-teal-50">
                {loginNotice}
              </div>
            )}

            <form onSubmit={submitLogin} className="space-y-4 text-left">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/80">
                  Email or username
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40">
                    <MailIcon />
                  </span>
                  <input
                    type="text"
                    autoComplete="username"
                    value={loginIdentifier}
                    onChange={(event) => {
                      setLoginIdentifier(event.target.value);
                      setFormError(null);
                    }}
                    placeholder="Email or username"
                    className={`${loginInputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/80">Password</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40">
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    className={`${loginInputClass} pl-11 pr-11`}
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

              <div className="mt-2 text-right">
                <button
                  type="button"
                  onClick={openForgotPassword}
                  className="cursor-pointer text-xs font-medium text-white/55 transition hover:text-white"
                >
                  Forgot password?
                </button>
              </div>

              {formError && (
                <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-xs leading-5 text-red-100">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-xl bg-[#18BFA9] px-5 py-3 text-sm font-semibold text-[#04211D] transition hover:bg-[#14A896] disabled:cursor-not-allowed disabled:opacity-60"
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
