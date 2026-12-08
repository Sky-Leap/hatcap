import type { Metadata } from "next";
import { AqrosStudio } from "@/components/aqros-studio";
import { ReadingNavigation, ReadingShelf } from "@/components/reading-pages";
import { cms } from "@/lib/cms";

export const metadata: Metadata = { title: "Novels | HatCap Reading Room", description: "Original fiction and longer stories from the HatCap reading room." };

export default async function NovelsPage() {
  const entries = (await cms.getEntries("novels"))
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map(({ slug, data }) => ({ slug, ...data }));
  return <AqrosStudio><div className="reading-publication reading-novels"><section className="reading-shelf-hero"><span className="reading-kicker">THE READING ROOM / FICTION</span><h1>Novels for<br /><em>slow hours.</em></h1><p>Stories that make a little more room inside the day.</p><ReadingNavigation active="/novels" /></section><section className="reading-collection section-pad"><div className="reading-section-heading"><div><span className="reading-kicker">THE FICTION SHELF / {String(entries.length).padStart(2, "0")}</span><h2>Take your time.</h2></div><span className="reading-shelf-note">Original stories, read at your own pace.</span></div><ReadingShelf entries={entries} collectionHref="/novels" emptyMessage="The first novel is being written now." /></section></div></AqrosStudio>;
}
