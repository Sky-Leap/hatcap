import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { cms } from "@/lib/cms";
import { Ticker } from "./aqros-studio";
import { MusicImageButton } from "./music-album-player";

type StudioContent = NonNullable<
  Awaited<ReturnType<typeof cms.getEntry<"studio">>>
>["data"];

export function StudioPageContent({ content }: { content: StudioContent }) {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">THE STUDIO / 2026</span>
        <h1>
          {content.heroFirst}
          <br />
          <span className="serif-italic">{content.heroSecond}</span>
        </h1>
        <p>{content.heroDescription}</p>
      </section>
      <section className="studio-visual">
        <video className="studio-visual-video" autoPlay muted loop playsInline aria-hidden="true">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/AI-6iJFlRElqxppWnFy9pzpcIV31HbRQE.mp4" type="video/mp4" />
        </video>
        <img
          className="studio-visual-wordmark"
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/t6x4O3L4nPLO98SgFEaoOlGt4.width_2948_height_670-M0g432VdjYDhWflnCwlhnsZWiQpddZ.webp"
          alt="Studio wordmark in chrome lettering"
        />
        <MusicImageButton trackIndex={0} />
        <div className="studio-visual-label">
          HUMAN CURIOSITY
          <br />
          INFINITE POSSIBILITY
        </div>
      </section>
      <section className="section-pad studio-story">
        <div className="section-kicker">
          <span>01 / OUR APPROACH</span>
          <span>CURIOUS BY DEFAULT</span>
        </div>
        <div className="intro-grid">
          <h2>
            Intuition,
            <br />
            with <span className="serif-italic">infrastructure.</span>
          </h2>
          <div className="intro-copy">
            <p className="lead">{content.approachLead}</p>
            {content.approachParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <Ticker />
      <section className="section-pad values">
        <div className="section-kicker">
          <span>02 / WHAT WE BELIEVE</span>
          <span>THE PRINCIPLES</span>
        </div>
        {content.values.map((value, index) => (
          <div className="value-row" key={value.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
        <figure className="beliefs-visual">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/QGfxIf8NWr8COrqFrE0rL9Bvko.width_2704_height_3760-wRp3YswNnJCgr4XNR8fX8K3s6n0GGd.webp"
            alt="A black-gloved hand holding a smartphone against a bright pink background"
            loading="lazy"
          />
          <figcaption>Curiosity, translated into something tangible.</figcaption>
        </figure>
      </section>
      <section className="section-pad studio-capabilities">
        <div className="section-kicker">
          <span>03 / OUR CAPABILITIES</span>
          <span>IDEAS TO IMPACT</span>
        </div>
        <div className="studio-section-heading">
          <h2>
            Different tools.
            <br />
            <span className="serif-italic">One clear vision.</span>
          </h2>
          <p>{content.capabilitiesIntro}</p>
        </div>
        <div className="studio-capability-list">
          {content.capabilities.map((capability, index) => (
            <article className="studio-capability" key={capability.title}>
              <span className="studio-item-index">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <span className="studio-item-detail">{capability.details}</span>
              </div>
              <ArrowUpRight size={20} aria-hidden="true" />
            </article>
          ))}
        </div>
        <Link href="/work" className="text-link">
          Explore selected work <ArrowRight size={16} />
        </Link>
      </section>
      <section className="section-pad studio-process">
        <div className="section-kicker">
          <span>04 / HOW WE WORK</span>
          <span>THOUGHTFUL BY DESIGN</span>
        </div>
        <div className="studio-section-heading">
          <h2>
            From possibility
            <br />
            <span className="serif-italic">to something real.</span>
          </h2>
          <p>{content.processIntro}</p>
        </div>
        <div className="studio-process-grid">
          {content.process.map((step, index) => (
            <article className="studio-process-step" key={step.title}>
              <span className="studio-item-index">
                {String(index + 1).padStart(2, "0")} /
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad studio-collaboration">
        <span className="eyebrow">A GOOD PLACE TO BEGIN</span>
        <div>
          <h2>{content.collaborationTitle}</h2>
          <p>{content.collaborationDescription}</p>
          <a href="mailto:hello@arqos.studio" className="studio-contact-link">
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
