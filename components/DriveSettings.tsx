"use client";

import { useState } from "react";

export default function DriveSettings({
  initialConnected,
  accountEmail,
}: {
  initialConnected: boolean;
  accountEmail: string;
}) {
  const [connected, setConnected] = useState(initialConnected);
  const [isWorking, setIsWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDisconnect() {
    setError(null);
    const ok = window.confirm(
      "Disconnect Google Drive?\n\nYour existing files stay in your Drive, but OSM and FAUST won't be able to read or save your data until you connect a Drive again. You can then connect a different Google account if you'd like to switch."
    );
    if (!ok) return;

    setIsWorking(true);
    try {
      const response = await fetch("/api/account/drive/disconnect", {
        method: "POST",
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data?.message || "Could not disconnect Drive.");
      }
      setConnected(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not disconnect Drive."
      );
    } finally {
      setIsWorking(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="mb-5">
        <div className="mb-4 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
          Google Drive
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Connected storage
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          OSM and FAUST keep your data in your own Google Drive. Disconnect to
          stop syncing or to switch to a different Drive.
        </p>
      </div>

      {connected ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-2xl border border-[#2EC4B6]/20 bg-[#2EC4B6]/[0.07] px-4 py-3 text-sm text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#2EC4B6]" />
            <span>
              Connected
              {accountEmail ? (
                <>
                  {" "}
                  as{" "}
                  <span className="font-medium text-white">{accountEmail}</span>
                </>
              ) : null}
            </span>
          </div>

          <button
            type="button"
            onClick={handleDisconnect}
            disabled={isWorking}
            className="w-full rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-100 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isWorking ? "Disconnecting..." : "Disconnect Google Drive"}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            <span>No Drive connected.</span>
          </div>

          <a
            href="/api/osm/drive/connect"
            className="block w-full rounded-xl bg-[#2EC4B6] px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
          >
            Connect Google Drive
          </a>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
          <p className="leading-6">{error}</p>
        </div>
      )}
    </div>
  );
}
