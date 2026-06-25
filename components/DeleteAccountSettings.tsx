"use client";

import { useState } from "react";

export default function DeleteAccountSettings({
  username,
  driveConnected,
}: {
  username: string;
  driveConnected: boolean;
}) {
  const [confirmation, setConfirmation] = useState("");
  const [isWorking, setIsWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canDelete = confirmation.trim() === username && !isWorking;

  async function handleDeleteAccount() {
    setError(null);

    if (confirmation.trim() !== username) {
      setError(`Type ${username} exactly to confirm account deletion.`);
      return;
    }

    const ok = window.confirm(
      "Permanently delete your ConvoSatya account?\n\nThe backend will delete your connected Google Drive folder first. If Drive deletion fails, your account will not be deleted. This cannot be undone."
    );

    if (!ok) return;

    setIsWorking(true);

    try {
      const response = await fetch("/api/account/delete", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not delete your account.");
      }

      window.location.href = "/";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete your account."
      );
    } finally {
      setIsWorking(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-red-400/20 bg-red-500/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="mb-5">
        <div className="mb-4 inline-flex rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-200">
          Danger zone
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Delete account
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          This permanently deletes your ConvoSatya account. If Google Drive is
          connected, the backend deletes your ConvoSatya Drive folder first and
          only then removes your backend account.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
        <p>
          Drive cleanup: {driveConnected ? "required before deletion" : "not connected"}
        </p>
        <p className="mt-2 text-slate-400">
          To confirm, type <span className="font-semibold text-white">{username}</span>.
        </p>
      </div>

      <input
        type="text"
        value={confirmation}
        onChange={(event) => setConfirmation(event.target.value)}
        placeholder={username}
        className="mt-4 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-red-300/60 focus:ring-2 focus:ring-red-400/15"
      />

      <button
        type="button"
        onClick={handleDeleteAccount}
        disabled={!canDelete}
        className="mt-4 w-full rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-100 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isWorking ? "Deleting account..." : "Delete my account"}
      </button>

      {error && (
        <div className="mt-4 rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
          <p className="leading-6">{error}</p>
        </div>
      )}
    </div>
  );
}
