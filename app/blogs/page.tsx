import type { Metadata } from "next";
import { AqrosStudio } from "@/components/aqros-studio";
import { ReadingNavigation, ReadingShelf } from "@/components/reading-pages";
import { cms } from "@/lib/cms";

export const metadata: Metadata = { title: "Blog Essays | HatCap Reading Room", description: "Thoughtful essays and notes on attention, love, and the everyday." };

export default async function BlogsPage() {
  const entries = (await cms.getEntries("blogs"))
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map(({ slug, data }) => ({ slug, ...data }));
  return <AqrosStudio><div className="reading-publication"><section className="reading-shelf-hero"><span className="reading-kicker">THE READING ROOM / ESSAYS</span><h1>Notes for<br /><em>being here.</em></h1><p>Small essays on ordinary things, and the meaning we find in them.</p><ReadingNavigation active="/blogs" /></section><section className="reading-collection section-pad"><div className="reading-section-heading"><div><span className="reading-kicker">RECENT WRITING / {String(entries.length).padStart(2, "0")}</span><h2>From the blog.</h2></div><span className="reading-shelf-note">New thoughts, whenever they&apos;re ready.</span></div><ReadingShelf entries={entries} collectionHref="/blogs" emptyMessage="Fresh notes are on their way." /></section></div></AqrosStudio>;
}
