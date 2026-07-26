import type { Metadata } from "next";
import OsmFooter from "@/components/products/osm/OsmFooter";
import OsmProductContent from "@/components/products/OsmProductContent";
import { getSessionUsername } from "@/lib/auth";

export const metadata: Metadata = {
  title: "OSM | One-Man Social Media",
  description:
    "OSM is private social media for an audience of one. Drop your niche obsessions into a feed that talks back \u2014 posts, replies, and AI agents, stored in your own Google Drive.",
};

export default async function OsmProductPage() {
  const loggedIn = Boolean(await getSessionUsername());

  return (
    <>
      <OsmProductContent loggedIn={loggedIn} />
      <OsmFooter />
    </>
  );
}
