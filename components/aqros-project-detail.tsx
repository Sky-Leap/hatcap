import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { AqrosProject } from "./aqros-project-data";
import { MusicImageButton } from "./music-album-player";

export function AqrosProjectDetail({
  project,
  previous,
  next,
}: {
  project: AqrosProject;
  previous: AqrosProject;
  next: AqrosProject;
}) {
  return (
    <>
      <section className="case-hero">
        <Link className="case-back" href="/work">
          <ArrowLeft size={15} /> All projects
        </Link>
        <div className="case-title-row">
          <div>
            <span className="eyebrow">SELECTED WORK / {project.type}</span>
            <h1>{project.name}</h1>
            <p>{project.label}</p>
          </div>
          <a className="case-step-link" href="#case-steps">
            View step-by-step <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className={`case-cover case-cover-${project.color} warm-light-frame`}>
          <img src={project.image} alt={`${project.name} project cover`} />
          <MusicImageButton trackIndex={0} />
          <span className="case-cover-caption">
            HatCap STUDIO&nbsp; / &nbsp;PROJECT FILE&nbsp; / &nbsp;2026
          </span>
        </div>
      </section>
      <section className="case-overview section-pad" id="case-study">
        <div className="case-overview-side">
          <span className="eyebrow">THE PROJECT / 01</span>
          <span className="case-overview-type">{project.type}</span>
          <span className="case-overview-year">A closer look at the work</span>
        </div>
        <div className="case-overview-main">
          <h2>{project.summary}</h2>
          <div className="case-overview-copy">
            <div>
              <span className="eyebrow">THE CHALLENGE</span>
              <p>{project.challenge}</p>
            </div>
            <div>
              <span className="eyebrow">THE APPROACH</span>
              <p>{project.approach}</p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="section-pad case-steps"
        id="case-steps"
        aria-label="Project process, step by step"
      >
        <div className="section-kicker">
          <span>THE PROCESS / STEP BY STEP</span>
          <span>FROM QUESTION TO OUTCOME</span>
        </div>
        <div className="case-steps-grid">
          {project.steps.map((step, i) => (
            <div key={step.title}>
              <span>
                {String(i + 1).padStart(2, "0")} /{" "}
                {["DISCOVER", "DESIGN", "DELIVER"][i] ?? "EXPLORE"}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="case-image-wide warm-light-frame">
        <img
          src={project.gallery[0].image}
          alt={project.gallery[0].alt}
          loading="lazy"
        />
        <MusicImageButton trackIndex={0} />
        <span className="case-image-label">
          A NEW PERSPECTIVE, BUILT AROUND PEOPLE.
        </span>
      </section>
      <section className="case-process section-pad">
        <div className="section-kicker">
          <span>02 / THE WORK</span>
          <span>THINKING INTO MAKING</span>
        </div>
        <div className="case-process-grid">
          <div>
            <span className="eyebrow">BUILT WITH INTENTION</span>
            <h2>
              From a sharp question to a{" "}
              <span className="serif-italic">clearer answer.</span>
            </h2>
          </div>
          <div className="case-highlights">
            {project.highlights.map((highlight, i) => (
              <div className="case-highlight" key={highlight}>
                <span>0{i + 1}</span>
                <h3>{highlight}</h3>
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </div>
      </section>
      {project.deepDive && (
        <section
          className="case-deep-dive section-pad"
          aria-labelledby="case-deep-dive-heading"
        >
          <div className="case-deep-intro">
            <span className="eyebrow">{project.deepDive.eyebrow}</span>
            <h2 id="case-deep-dive-heading">{project.deepDive.heading}</h2>
            <p>{project.deepDive.introduction}</p>
          </div>
          <div className="case-deep-sections">
            {project.deepDive.sections.map((section) => (
              <div className="case-deep-section" key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="case-gallery section-pad">
        <div className="case-gallery-lead">
          <span className="eyebrow">03 / IN THE DETAILS</span>
          <p>One connected idea, considered from every angle.</p>
        </div>
        <div className="case-gallery-grid">
          {project.gallery.map((image, i) => (
            <figure
              className={`case-gallery-image warm-light-frame case-gallery-${i + 1}`}
              key={image.image}
            >
              <img src={image.image} alt={image.alt} loading="lazy" />
              <MusicImageButton trackIndex={0} />
              <figcaption>{image.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="case-outcome">
        <span className="eyebrow">04 / THE OUTCOME</span>
        <h2>
          Make it useful.
          <br />
          <span className="serif-italic">Make it feel possible.</span>
        </h2>
        <p>{project.outcome}</p>
      </section>
      <section className="case-services section-pad">
        <div className="section-kicker">
          <span>THE COLLABORATION</span>
          <span>STRATEGY × DESIGN × TECHNOLOGY</span>
        </div>
        <div className="case-service-list">
          {project.services.map((service, i) => (
            <div key={service}>
              <span>0{i + 1}</span>
              <span>{service}</span>
              <ArrowUpRight size={14} />
            </div>
          ))}
        </div>
      </section>
      <nav className="case-pagination" aria-label="More projects">
        <Link href={`/work/${previous.slug}`}>
          <ArrowLeft size={15} />
          <span>
            <small>PREVIOUS PROJECT</small>
            {previous.name}
          </span>
        </Link>
        <Link href="/work" className="case-all-projects">
          All work
        </Link>
        <Link href={`/work/${next.slug}`}>
          <span>
            <small>NEXT PROJECT</small>
            {next.name}
          </span>
          <ArrowRight size={15} />
        </Link>
      </nav>
    </>
  );
}
