import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Content } from "v0-cms/react";
import { AqrosStudio } from "@/components/aqros-studio";
import { cms } from "@/lib/cms";

type ArticleProps = { params: Promise<{ slug: string }> };

function formatDate(date: string) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime())
    ? date
    : new Intl.DateTimeFormat("en", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(parsed);
}

export async function generateStaticParams() {
  return (await cms.getEntries("journal"))
    .filter((entry) => entry.data.status === "published")
    .map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: ArticleProps): Promise<Metadata> {
  const entry = await cms.getEntry("journal", (await params).slug);
  if (!entry || entry.data.status !== "published") return {};
  return {
    title: `${entry.data.title} | Arqos Studio Journal`,
    description: entry.data.description,
  };
}

export default async function JournalArticle({ params }: ArticleProps) {
  const entry = await cms.getEntry("journal", (await params).slug);
  if (!entry || entry.data.status !== "published") notFound();
  const related = (await cms.getEntries("journal"))
    .filter(
      (item) => item.data.status === "published" && item.slug !== entry.slug,
    )
    .sort(
      (a, b) =>
        Number(b.data.category === entry.data.category) -
          Number(a.data.category === entry.data.category) ||
        b.data.date.localeCompare(a.data.date),
    )
    .slice(0, 2);
  const readingTime = Math.max(
    1,
    Math.ceil(entry.body.trim().split(/\s+/).length / 200),
  );

  return (
    <AqrosStudio>
      <article className="journal-detail section-pad">
        <Link className="case-back" href="/journal">
          <ArrowLeft size={15} /> All notes
        </Link>
        <header className="journal-detail-header journal-enter">
          <div className="journal-detail-overline">
            <span className="eyebrow">THE JOURNAL / {entry.data.category}</span>
            <span className="eyebrow">{readingTime} MIN READ</span>
          </div>
          <h1>{entry.data.title}</h1>
          <div className="journal-detail-intro">
            <p>{entry.data.description}</p>
            <span className="eyebrow">{formatDate(entry.data.date)}</span>
          </div>
        </header>
        {entry.data.image && (
          <figure className="journal-detail-image journal-enter-image warm-light-frame">
            <img src={entry.data.image} alt={entry.data.imageAlt || ""} />
          </figure>
        )}
        <div className="journal-reading-layout">
          <aside
            className="journal-reading-meta"
            aria-label="Article information"
          >
            <span className="eyebrow">A NOTE FROM</span>
            <strong>Arqos Studio</strong>
            <span>
              {entry.data.category}
              <br />
              {readingTime} min read
            </span>
          </aside>
          <div className="journal-detail-body">
            <Content markdown={entry.body} />
          </div>
        </div>
        {related.length > 0 && (
          <section
            className="journal-related"
            aria-labelledby="related-heading"
          >
            <div className="journal-related-heading">
              <div>
                <span className="eyebrow">KEEP EXPLORING</span>
                <h2 id="related-heading">More to think about.</h2>
              </div>
              <Link href="/journal" className="text-link">
                View all notes <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="journal-related-grid">
              {related.map((item) => (
                <article className="journal-card" key={item.slug}>
                  <Link
                    className="journal-card-link"
                    href={`/journal/${item.slug}`}
                  >
                    {item.data.image && (
                      <div className="journal-card-image warm-light-frame">
                        <img
                          src={item.data.image}
                          alt={item.data.imageAlt || ""}
                          loading="lazy"
                        />
                        <span>
                          <ArrowUpRight size={20} />
                        </span>
                      </div>
                    )}
                    <div className="journal-card-info">
                      <span className="eyebrow">
                        {item.data.category} / {formatDate(item.data.date)}
                      </span>
                      <h3>{item.data.title}</h3>
                      <p>{item.data.description}</p>
                      <span className="text-link">
                        Read the note <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>
    </AqrosStudio>
  );
}
