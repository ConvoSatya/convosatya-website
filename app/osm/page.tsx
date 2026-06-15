import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import DemoLogoutButton from "@/components/DemoLogoutButton";
import OsmApp from "@/components/osm/OsmApp";
import { getSessionUsername, getDriveStatus } from "@/lib/auth";
import "./osm-scoped.css";

export const metadata = {
  title: "OSM — ConvoSatya",
};

export default async function OsmPage() {
  const username = await getSessionUsername();

  if (!username) {
    redirect("/login?next=/osm");
  }

  const drive = await getDriveStatus(username);
  const connected = Boolean(drive?.connected);

  return (
    <main className="flex min-h-screen flex-col bg-[#020617] text-white">
      <Navbar />

      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/40 px-6 pt-20 pb-3 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-3 py-1 text-xs font-medium text-[#2EC4B6]">
            OSM
          </span>
          <p className="text-sm text-slate-400">
            Signed in as{" "}
            <span className="font-medium text-[#2EC4B6]">{username}</span>
          </p>
        </div>

        <DemoLogoutButton />
      </div>

      {connected ? (
        <div
          className="osm-scope"
          style={{ flex: 1, minHeight: 0, overflow: "auto" }}
        >
          <OsmApp />
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center px-6 py-16">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center shadow-2xl shadow-black/30 backdrop-blur">
            <div className="mb-4 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
              Google Drive
            </div>
            <h1 className="text-2xl font-semibold text-white">
              Connect Drive to use OSM
            </h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              OSM keeps your posts, agents, and documents in your own Google
              Drive — nothing is stored on our servers. Connect your Drive to
              get started.
            </p>
            <a
              href="/api/osm/drive/connect"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#2EC4B6] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#5bd8cd]"
            >
              Connect Google Drive
            </a>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              You can disconnect anytime from your account settings.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
