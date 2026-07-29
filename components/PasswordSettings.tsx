"use client";

import { FormEvent, useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

export default function PasswordSettings() {
  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [success, setSuccess] =
    useState<string | null>(null);

  const fieldClass =
    "w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 pr-11 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#2EC4B6]/60";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-300";

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError(null);
    setSuccess(null);

    if (!currentPassword) {
      setError("Enter your current password.");
      return;
    }

    if (newPassword.length < 8) {
      setError(
        "New password must be at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    if (newPassword === currentPassword) {
      setError(
        "New password must be different from your current password."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/account/password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
          body: JSON.stringify({
            current_password: currentPassword,
            new_password: newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.message ||
            "Could not change your password."
        );
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setSuccess(
        "Your password has been changed."
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not change your password."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="mb-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
          <LockKeyhole size={15} />
          Security
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white">
          Change password
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Enter your current password before choosing a new one.
          Google sign-in will remain connected.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div>
          <label className={labelClass}>
            Current password
          </label>

          <div className="relative">
            <input
              type={
                showCurrentPassword
                  ? "text"
                  : "password"
              }
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => {
                setCurrentPassword(
                  event.target.value
                );
                setError(null);
              }}
              className={fieldClass}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowCurrentPassword(
                  (value) => !value
                )
              }
              aria-label={
                showCurrentPassword
                  ? "Hide current password"
                  : "Show current password"
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
            >
              {showCurrentPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            New password
          </label>

          <div className="relative">
            <input
              type={
                showNewPassword
                  ? "text"
                  : "password"
              }
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => {
                setNewPassword(
                  event.target.value
                );
                setError(null);
              }}
              placeholder="At least 8 characters"
              className={fieldClass}
              minLength={8}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowNewPassword(
                  (value) => !value
                )
              }
              aria-label={
                showNewPassword
                  ? "Hide new password"
                  : "Show new password"
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
            >
              {showNewPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            Confirm new password
          </label>

          <input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(
                event.target.value
              );
              setError(null);
            }}
            className={fieldClass}
            minLength={8}
            required
          />
        </div>

        {error && (
          <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
            <p className="leading-6">{error}</p>
          </div>
        )}

        {success && !error && (
          <div className="rounded-2xl border border-[#2EC4B6]/40 bg-[#2EC4B6]/10 p-4 text-sm text-[#bff3ee]">
            <p className="leading-6">
              {success}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Changing password..."
            : "Change password"}
        </button>
      </form>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        Don&apos;t know your current password? Use the
        “Forgot password?” option on the sign-in screen.
      </p>
    </div>
  );
}