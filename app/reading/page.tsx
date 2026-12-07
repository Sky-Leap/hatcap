import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AqrosStudio } from "@/components/aqros-studio";
import { ReadingNavigation, ReadingShelf } from "@/components/reading-pages";
import type { ReadingEntry } from "@/components/reading-pages";
import { cms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Reading Room | HatCap Studio",
  description: "A small reading room for original fiction, considered essays, and short love poems.",
};

export default async function ReadingPage() {
  const [novels, blogs, poems] = await Promise.all([
    cms.getEntries("novels"),
    cms.getEntries("blogs"),
    cms.getEntries("poems"),
  ]);
  const visible = <T extends { data: { status: string } },>(entries: T[]) => entries.filter((entry) => entry.data.status === "published");
  const recent = (entries: ReadingEntry[]) => [...entries].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);
  const novelItems = visible(novels).map(({ slug, data }) => ({ slug, ...data }));
  const blogItems = visible(blogs).map(({ slug, data }) => ({ slug, ...data }));
  const poemItems = visible(poems).map(({ slug, data }) => ({ slug, ...data }));

  return (
    <AqrosStudio>
      <div className="reading-publication">
        <section className="reading-landing-hero">
          <div className="reading-hero-line"><span>HATCAP / READING ROOM</span><span>FICTION · NOTES · POEMS</span></div>
          <h1>Words for<br /><em>the feeling.</em></h1>
          <div className="reading-hero-foot">
            <p>A quiet corner for stories, small observations, and the things we find hard to say out loud.</p>
            <ReadingNavigation />
          </div>
        </section>
        <section className="reading-intro section-pad">
          <span className="reading-kicker">A PLACE TO PAUSE</span>
          <p>Made for readers, not for the scroll. Take a story with you, stay for a thought, or leave with a few lines in your pocket.</p>
        </section>
        <section className="reading-collection section-pad">
          <div className="reading-section-heading">
            <div><span className="reading-kicker">FICTION / {String(novelItems.length).padStart(2, "0")}</span><h2>Novels</h2></div>
            <Link href="/novels">Explore the shelf <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <ReadingShelf entries={recent(novelItems)} collectionHref="/novels" emptyMessage="The first novel is being written now." />
        </section>
        <section className="reading-collection section-pad">
          <div className="reading-section-heading">
            <div><span className="reading-kicker">ESSAYS / {String(blogItems.length).padStart(2, "0")}</span><h2>From the blog</h2></div>
            <Link href="/blogs">Read all essays <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <ReadingShelf entries={recent(blogItems)} collectionHref="/blogs" emptyMessage="Fresh notes are on their way." />
        </section>
        <section className="reading-collection section-pad reading-poetry-collection">
          <div className="reading-section-heading">
            <div><span className="reading-kicker">IN A FEW LINES / {String(poemItems.length).padStart(2, "0")}</span><h2>Love, briefly.</h2></div>
            <Link href="/poems">Open the poems <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <ReadingShelf entries={recent(poemItems)} collectionHref="/poems" emptyMessage="A few little love poems are taking shape." />
        </section>
      </div>
    </AqrosStudio>
  );
}
