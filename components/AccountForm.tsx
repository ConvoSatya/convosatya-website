"use client";

import { FormEvent, useState } from "react";

export default function AccountForm({
  initialFirstName,
  initialLastName,
  initialUsername,
  email,
}: {
  initialFirstName: string;
  initialLastName: string;
  initialUsername: string;
  email?: string;
}) {
  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [username, setUsername] = useState(initialUsername);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const fieldClass =
    "w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#2EC4B6]/60";
  const labelClass = "mb-2 block text-sm font-medium text-slate-300";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    if (!firstName.trim() || !lastName.trim()) {
      setError("First and last name are required.");
      return;
    }
    if (username.trim().length < 3) {
      setError("Username must be at least 3 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          username: username.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not save your changes.");
      }
      setSuccess(true);
      // If the username changed, reload so the session + display refresh.
      if (data.username && data.username !== initialUsername) {
        window.location.reload();
      }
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
          Account
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Your account
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Update your name and username. Your username is also your display name
          in OSM.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>First name</label>
            <input
              type="text"
              autoComplete="given-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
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
              className={fieldClass}
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Username</label>
          <input
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className={fieldClass}
            required
            minLength={3}
          />
          <p className="mt-1.5 text-xs text-slate-500">
            Lowercase letters, numbers, and underscores. Also used as your OSM
            handle.
          </p>
        </div>

        {email ? (
          <div>
            <label className={labelClass}>
              Email <span className="text-slate-500">(read-only)</span>
            </label>
            <input
              type="email"
              value={email}
              disabled
              className={`${fieldClass} cursor-not-allowed opacity-60`}
            />
          </div>
        ) : null}

        {error && (
          <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
            <p className="leading-6">{error}</p>
          </div>
        )}
        {success && !error && (
          <div className="rounded-2xl border border-[#2EC4B6]/40 bg-[#2EC4B6]/10 p-4 text-sm text-[#bff3ee]">
            <p className="leading-6">Saved.</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
}
