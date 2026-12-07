"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

type FilmChapter = {
  image: string;
  alt: string;
  title: string;
  quote: string;
};

type FilmContent = {
  title: string;
  description: string;
  cover: string;
  coverAlt: string;
  chapters: FilmChapter[];
};

export function AqrosFilmPage({ film }: { film: FilmContent }) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const chapter = film.chapters[activeChapter];

  useEffect(() => {
    if (!isPlaying || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveChapter((index) => (index + 1) % film.chapters.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [film.chapters.length, isPlaying]);

  const goToChapter = (direction: -1 | 1) => {
    setActiveChapter((index) => (index + direction + film.chapters.length) % film.chapters.length);
  };

  return (
    <article className="film-page section-pad">
      <Link className="film-back-link" href="/">
        <ArrowLeft aria-hidden="true" /> Back to the studio
      </Link>
      <header className="film-page-heading">
        <span className="eyebrow">HATCAP® / STUDIO FILM</span>
        <h1>{film.title}</h1>
        <p>{film.description}</p>
      </header>
      <section className="film-cinema" aria-label={`${film.title} visual story`}>
        <div className="film-cinema-frame">
          <img key={chapter.image} src={chapter.image} alt={chapter.alt} />
          <div className="film-cinema-shade" />
          <div className="film-cinema-progress" aria-label={`Frame ${activeChapter + 1} of ${film.chapters.length}`}>
            {film.chapters.map((item, index) => (
              <button
                key={`${item.title}-${index}`}
                type="button"
                className={index === activeChapter ? "is-active" : index < activeChapter ? "is-passed" : ""}
                onClick={() => setActiveChapter(index)}
                aria-label={`Show frame ${index + 1}: ${item.title}`}
                aria-current={index === activeChapter ? "step" : undefined}
              >
                <span />
              </button>
            ))}
          </div>
          <div className="film-cinema-caption" aria-live="polite">
            <span>{String(activeChapter + 1).padStart(2, "0")} / {String(film.chapters.length).padStart(2, "0")}</span>
            <h2>{chapter.title}</h2>
            <p>“{chapter.quote}”</p>
          </div>
          <div className="film-cinema-controls">
            <button type="button" onClick={() => goToChapter(-1)} aria-label="Previous frame"><ArrowLeft /></button>
            <button type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? "Pause film" : "Play film"}>
              {isPlaying ? <Pause /> : <Play fill="currentColor" />}
            </button>
            <button type="button" onClick={() => goToChapter(1)} aria-label="Next frame"><ArrowRight /></button>
          </div>
        </div>
        <aside className="film-cinema-note">
          <span className="eyebrow">A NOTE FROM THE STUDIO</span>
          <p>Move through each frame at your own pace. The story plays softly in the background, or use the controls to find your own rhythm.</p>
          <Link href="/studio">Explore how we work <ArrowRight aria-hidden="true" /></Link>
        </aside>
      </section>
    </article>
  );
}
