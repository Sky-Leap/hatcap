import type { Metadata } from "next";
import { AqrosStudio } from "@/components/aqros-studio";
import { ReadingNavigation, ReadingShelf } from "@/components/reading-pages";
import { cms } from "@/lib/cms";

export const metadata: Metadata = { title: "Love Poems | HatCap Reading Room", description: "Short love poems for the things we almost said, and the things we did." };

export default async function PoemsPage() {
  const entries = (await cms.getEntries("poems"))
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map(({ slug, data }) => ({ slug, ...data }));
  return <AqrosStudio><div className="reading-publication"><section className="reading-shelf-hero reading-poems-hero"><span className="reading-kicker">THE READING ROOM / POEMS</span><h1>Love,<br /><em>in a few lines.</em></h1><p>Brief notes for the long feeling. Read one, keep one, send one.</p><ReadingNavigation active="/poems" /></section><section className="reading-collection section-pad"><div className="reading-section-heading"><div><span className="reading-kicker">SHORT LOVE POEMS / {String(entries.length).padStart(2, "0")}</span><h2>For someone.</h2></div><span className="reading-shelf-note">A small collection, written with care.</span></div><ReadingShelf entries={entries} collectionHref="/poems" emptyMessage="A few little love poems are taking shape." /></section></div></AqrosStudio>;
}
