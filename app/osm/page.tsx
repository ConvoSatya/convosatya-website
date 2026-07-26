import { redirect } from "next/navigation";
import OsmApp from "@/components/osm/OsmApp";
import OsmProfileAvatarBridge from "@/components/osm/OsmProfileAvatarBridge";
import { getSessionUsername, getDriveStatus, getAccount } from "@/lib/auth";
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
  const account = await getAccount(username);
  const userAvatarUrl = (account?.avatar_url as string) || "";

  return (
    <main className="flex h-screen flex-col bg-[#020617] text-white">
      {connected ? (
        <div
          className="osm-scope"
          style={{ flex: 1, minHeight: 0, overflow: "auto" }}
        >
          <OsmProfileAvatarBridge
            userAvatarUrl={userAvatarUrl}
            userUsername={username}
          />
          <OsmApp userAvatarUrl={userAvatarUrl} />
        </div>
      ) : (
        <div
          className="osm-scope"
          style={{ flex: 1, minHeight: 0, overflow: "auto" }}
        >
          <div className="osm-connect">
            <div className="osm-connect-card">
              <span className="osm-connect-badge">Google Drive</span>
              <h1>Connect Drive to use OSM</h1>
              <p>
                OSM keeps your posts, agents, and documents in your own Google
                Drive — nothing is stored on our servers. Connect your Drive
                to get started.
              </p>
              <a className="osm-connect-button" href="/api/osm/drive/connect">
                Connect Google Drive
              </a>
              <p className="osm-connect-note">
                You can disconnect anytime from your account settings.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
