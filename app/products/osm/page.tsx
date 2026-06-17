import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OsmProductContent from "@/components/products/OsmProductContent";
import { getSessionUsername } from "@/lib/auth";

export const metadata: Metadata = {
  title: "OSM — ConvoSatya",
  description:
    "OSM is private social media for an audience of one. Drop your niche obsessions into a feed that talks back \u2014 posts, replies, and AI agents, stored in your own Google Drive.",
};

export default async function OsmProductPage() {
  const loggedIn = Boolean(await getSessionUsername());

  return (
    <>
      <Navbar />
      <OsmProductContent loggedIn={loggedIn} />
      <Footer />
    </>
  );
}
