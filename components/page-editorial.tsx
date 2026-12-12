import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cms } from "@/lib/cms";
import { MusicImageButton } from "./music-album-player";

export async function PageEditorial({
  slug,
}: {
  slug: "home" | "work" | "journal" | "archive" | "pricing";
}) {
  const entry = await cms.getEntry("pages", slug);
  if (!entry) return null;
  const story = entry.data;
  const shouldAnimateImage =
    slug === "work" || slug === "journal" || slug === "archive";
  return (
    <section className="section-pad page-editorial">
      <div className="section-kicker">
        <span>{story.eyebrow}</span>
        <span>ARQOS STUDIO</span>
      </div>
      <div className="page-editorial-layout">
        <div
          className={`page-editorial-image${
            shouldAnimateImage ? " warm-light-frame" : ""
          }`}
        >
          <img src={story.image} alt={story.imageAlt} loading="lazy" />
          <MusicImageButton trackIndex={0} />
        </div>
        <div className="page-editorial-copy">
          <h2>
            {story.heading}
            <br />
            <span className="serif-italic">{story.emphasis}</span>
          </h2>
          <p className="page-editorial-lead">{story.lead}</p>
          <p>{story.detail}</p>
          <Link className="page-editorial-link" href={story.linkHref}>
            {story.linkText} <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
