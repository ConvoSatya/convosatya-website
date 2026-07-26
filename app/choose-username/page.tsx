import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChooseUsernameForm from "@/components/ChooseUsernameForm";

export const metadata = {
  title: "Choose a username — ConvoSatya",
};

export default async function ChooseUsernamePage() {
  const cookieStore = await cookies();
  const pending = cookieStore.get("g_pending")?.value;
  const suggested = cookieStore.get("g_suggested")?.value || "";
  // Players who tapped "Continue with Google" from the Spot the Scam
  // Challenge Complete screen get the Faust wishlist checkbox pre-ticked —
  // every other entry point (OSM, /register, /login) keeps its default
  // unchecked, since g_oauth_next is only "/spot-the-scam" for that path.
  const cameFromGame = cookieStore.get("g_oauth_next")?.value === "/spot-the-scam";

  if (!pending) {
    redirect("/register");
  }

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <Navbar />
      <section className="relative flex min-h-[calc(100vh-120px)] items-center justify-center overflow-hidden px-6 pb-20 pt-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />
        <ChooseUsernameForm suggested={suggested} defaultWishlist={cameFromGame} />
      </section>
      <Footer />
    </main>
  );
}
