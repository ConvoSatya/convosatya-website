import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AccountForm from "@/components/AccountForm";
import PasswordSettings from "@/components/PasswordSettings";
import DriveSettings from "@/components/DriveSettings";
import AvatarSettings from "@/components/AvatarSettings";
import DeleteAccountSettings from "@/components/DeleteAccountSettings";
import { getSessionUsername, getAccount, getDriveStatus } from "@/lib/auth";

export const metadata = {
  title: "Account — ConvoSatya",
};

export default async function AccountPage() {
  const username = await getSessionUsername();
  if (!username) {
    redirect("/login?next=/account");
  }

  const account = await getAccount(username);
  const drive = await getDriveStatus(username);
  const currentUsername = (account?.username as string) || username;

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <Navbar />
      <section className="relative flex min-h-[calc(100vh-120px)] items-center justify-center overflow-hidden px-6 pb-20 pt-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />
        <div className="flex w-full max-w-md flex-col items-center gap-6">
          <AvatarSettings
            initialAvatarUrl={(account?.avatar_url as string) || ""}
            displayName={
              (account?.first_name as string) ||
              currentUsername
            }
          />

          <AccountForm
            initialFirstName={(account?.first_name as string) || ""}
            initialLastName={(account?.last_name as string) || ""}
            initialUsername={currentUsername}
            email={(account?.email as string) || ""}
          />

          <PasswordSettings />

          <DriveSettings
            initialConnected={Boolean(drive?.connected)}
            accountEmail={(drive?.google_account_email as string) || ""}
          />
          
          <DeleteAccountSettings
            username={currentUsername}
            driveConnected={Boolean(drive?.connected)}
          />
        </div>
      </section>
      <Footer />
    </main>
  );
}
