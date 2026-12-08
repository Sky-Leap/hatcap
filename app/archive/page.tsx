import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AqrosStudio } from "@/components/aqros-studio";
import { cms, getProjects } from "@/lib/cms";
import { PageEditorial } from "@/components/page-editorial";

export default async function ArchivePage() {
  const [projects, journal] = await Promise.all([
    getProjects(),
    cms.getEntries("journal"),
  ]);
  const entries = journal
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
  return (
    <AqrosStudio editorial={<PageEditorial slug="archive" />}>
      <section className="page-hero archive-hero">
        <span className="eyebrow">THE ARCHIVE / WORK & IDEAS</span>
        <h1>
          Made, noted,
          <br />
          <span className="serif-italic">remembered.</span>
        </h1>
        <p>
          A growing collection of projects, processes, and perspectives from the
          studio.
        </p>
      </section>
      <section className="section-pad archive-section">
        <div className="section-kicker">
          <span>PROJECT FILES</span>
          <Link href="/work">
            VIEW ALL WORK <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="archive-projects">
          {projects.map((project) => (
            <Link
              className="archive-project"
              href={`/work/${project.slug}`}
              key={project.slug}
            >
              <div className="archive-project-image warm-light-frame">
                <img
                  src={project.image}
                  alt={`${project.name} project`}
                  loading="lazy"
                />
              </div>
              <div>
                <h2>{project.name}</h2>
                <span>{project.type}</span>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>
      <section className="section-pad archive-section archive-notes">
        <div className="section-kicker">
          <span>FROM THE JOURNAL</span>
          <Link href="/journal">
            ALL STORIES <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="journal-rows">
          {entries.map((entry) => (
            <Link
              href={`/journal/${entry.slug}`}
              className="journal-row"
              key={entry.slug}
            >
              <span className="journal-num">{entry.data.date.slice(0, 4)}</span>
              <div>
                <h3>{entry.data.title}</h3>
                <p>{entry.data.category}</p>
              </div>
              <ArrowUpRight className="row-arrow" />
            </Link>
          ))}
        </div>
      </section>
    </AqrosStudio>
  );
}
