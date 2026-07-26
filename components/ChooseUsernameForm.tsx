"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import DateOfBirthInput from "@/components/DateOfBirthInput";

export default function ChooseUsernameForm({
  suggested,
  defaultWishlist = false,
}: {
  suggested: string;
  /** Pre-ticks the Faust wishlist checkbox — used when the user arrived via
   *  the Spot the Scam game's "Continue with Google" (see choose-username
   *  page.tsx). Every other entry point keeps the unchecked default. */
  defaultWishlist?: boolean;
}) {
  const [username, setUsername] = useState(suggested);
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [wishlistFaust, setWishlistFaust] = useState(defaultWishlist);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmed = username.trim();
    if (trimmed.length < 3) {
      setError("Username must be at least 3 characters.");
      return;
    }

    if (!dateOfBirth) {
      setError("Please enter your date of birth.");
      return;
    }

    if (!agreed) {
      setError("Please agree to the Terms and Privacy Policy to continue.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/google/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: trimmed,
          date_of_birth: dateOfBirth,
          accepted_terms: agreed,
          wishlist_faust: wishlistFaust,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not create your account.");
      }
      window.location.href = data.next || "/";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="mb-6">
        <div className="mb-4 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
          Almost there
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          A couple of details
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Pick your ConvoSatya username (also your display name in OSM) and
          confirm your date of birth.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Username
          </label>
          <input
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Choose a username"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#2EC4B6]/60"
            required
            minLength={3}
            autoFocus
          />
          <p className="mt-1.5 text-xs text-slate-500">
            Lowercase letters, numbers, and underscores.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Date of birth
          </label>
          <DateOfBirthInput
            value={dateOfBirth}
            onChange={setDateOfBirth}
            selectClassName="w-full rounded-2xl border border-white/10 bg-black/30 px-3 py-3 text-sm text-white outline-none focus:border-[#2EC4B6]/60"
          />
        </div>

        {error && (
          <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
            <p className="leading-6">{error}</p>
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

        <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-400">
          <input
            type="checkbox"
            checked={wishlistFaust}
            onChange={(event) => setWishlistFaust(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#2EC4B6]"
          />
          <span>
            Add me to the Faust wishlist &mdash; get an early heads-up when Faust
            launches.
          </span>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Continue"}
        </button>
      </form>
    </div>
  );
}
