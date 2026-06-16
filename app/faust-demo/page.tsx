import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaustDemoChat from "@/components/FaustDemoChat";
import DemoLogoutButton from "@/components/DemoLogoutButton";
import { getSessionUsername, getAccount } from "@/lib/auth";

export default async function FaustDemoPage() {
  const username = await getSessionUsername();

  if (!username) {
    redirect("/login?next=/faust-demo");
  }

  const account = await getAccount(username);
  const hasFaustAccess = Boolean(account?.faust_access);

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <Navbar />

      <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />

        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-4 inline-flex rounded-full border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 px-4 py-2 text-sm font-medium text-[#2EC4B6]">
              FAUST Demo
            </div>

            <h1 className="mb-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Conversational scam detection in real time
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <p>
                Signed in as{" "}
                <span className="font-medium text-[#2EC4B6]">{username}</span>
              </p>

              <DemoLogoutButton />
            </div>
          </div>

          {hasFaustAccess ? (
            <FaustDemoChat key={username} demoUserId={username} />
          ) : (
            <div className="max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-black/30 backdrop-blur">
              <h2 className="text-2xl font-semibold text-white">
                FAUST demo access not yet enabled
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Your account is active and you cannot use{" "}
                <Link
                  href="/osm"
                  className="font-medium text-[#2EC4B6] hover:text-[#5bd8cd]"
                >
                  OSM
                </Link>{" "}
                right now. The FAUST scam-detection demo is currently invite-only
                — the ConvoSatya team grants access per account.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                Want in? Reach out at{" "}
                <a
                  href="mailto:support@convosatya.com?subject=FAUST%20demo%20access"
                  className="font-medium text-[#2EC4B6] hover:text-[#5bd8cd]"
                >
                  support@convosatya.com
                </a>{" "}
                and mention your username{" "}
                <span className="font-medium text-slate-200">{username}</span>.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
