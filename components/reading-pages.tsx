import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Content } from "v0-cms/react";
import { MusicImageButton } from "./music-album-player";

export type ReadingEntry = {
  slug: string;
  title: string;
  description: string;
  author: string;
  date: string;
  category?: string;
  genre?: string;
  image?: string;
  imageAlt?: string;
};

const readingLinks = [
  { label: "Novels", href: "/novels" },
  { label: "Blog essays", href: "/blogs" },
  { label: "Love poems", href: "/poems" },
];

export function ReadingNavigation({ active }: { active?: string }) {
  return (
    <nav className="reading-navigation" aria-label="Reading categories">
      {readingLinks.map((item) => (
        <Link key={item.href} href={item.href} aria-current={active === item.href ? "page" : undefined}>
          {item.label}<ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}

export function ReadingShelf({
  entries,
  collectionHref,
  emptyMessage,
}: {
  entries: ReadingEntry[];
  collectionHref: string;
  emptyMessage?: string;
}) {
  if (entries.length === 0) {
    return <p className="reading-empty">{emptyMessage || "New writing is on its way."}</p>;
  }
  return (
    <div className="reading-grid">
      {entries.map((entry) => (
        <article className="reading-card" key={entry.slug}>
          <div className="reading-card-link">
            {entry.image && (
              <div className="reading-card-image">
                <Link href={`${collectionHref}/${entry.slug}`} aria-label={`Read ${entry.title}`}>
                  <img src={entry.image} alt={entry.imageAlt || ""} loading="lazy" />
                  <span className="reading-card-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
                </Link>
                <MusicImageButton trackIndex={0} />
              </div>
            )}
            <div className="reading-card-copy">
              <span className="reading-card-meta">{entry.genre || entry.category || "A HatCap reading"} · {entry.date}</span>
              <h2><Link href={`${collectionHref}/${entry.slug}`}>{entry.title}</Link></h2>
              <p>{entry.description}</p>
              <span className="reading-card-author">By {entry.author}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ReadingDetail({
  entry,
  backHref,
  backLabel,
  kind,
  body,
}: {
  entry: ReadingEntry;
  backHref: string;
  backLabel: string;
  kind: "novel" | "blog" | "poem";
  body: string;
}) {
  const readTime = Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200));
  return (
    <article className={`reading-detail reading-detail-${kind}`}>
      {kind === "novel" && <div className="novel-edge-columns" aria-hidden="true"><i /><i /><i /><i /></div>}
      <Link className="reading-back" href={backHref}><ArrowLeft size={15} aria-hidden="true" />{backLabel}</Link>
      <header className="reading-detail-header">
        <div className="reading-detail-meta">
          <span>{entry.genre || entry.category || (kind === "poem" ? "Love poem" : "Reading")}</span>
          <span>{kind === "poem" ? "A short poem" : `${readTime} min read`}</span>
        </div>
        <h1>{entry.title}</h1>
        <div className="reading-detail-deck">
          <p>{entry.description}</p>
          <span>By {entry.author}<br />{entry.date}</span>
        </div>
      </header>
      {entry.image && (
        <figure className="reading-detail-image">
          <img src={entry.image} alt={entry.imageAlt || ""} />
          <MusicImageButton trackIndex={0} />
        </figure>
      )}
      <div className={`reading-detail-body${kind === "poem" ? " reading-poem-body" : ""}`}>
        {kind === "poem" && <span className="reading-poem-label">For the moments that stay</span>}
        <Content markdown={body} />
      </div>
      <div className="reading-detail-return"><Link href={backHref}>{backLabel}<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
    </article>
  );
}
