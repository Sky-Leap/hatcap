"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";
import { MusicImageButton } from "./music-album-player";

const storySlides = [
  {
    image: "/aqros-assets/images/gAOqQ7ashqfpKB5NgxNSCeq2ncc.width_4796_height_4032.webp",
    alt: "A quiet, expressive portrait from the studio archive",
    chapter: "A softer kind of thinking",
    quote: "The best ideas don’t arrive loudly. They find their shape when we make room to notice.",
  },
  {
    image: "/aqros-assets/images/C6MefHZjn1GFq3zmR884wfY7c.width_1200_height_1500.webp",
    alt: "An editorial fashion image from a studio project",
    chapter: "Made with feeling",
    quote: "A point of view is more than how something looks. It’s how it makes someone feel.",
  },
  {
    image: "/aqros-assets/images/Vs6tLW4jUjWu4DTws7jannb0cyg.width_1200_height_675.webp",
    alt: "A calm, considered visual from the studio’s creative archive",
    chapter: "The feeling stays",
    quote: "Thoughtful design leaves a little space for people to make the story their own.",
  },
];

const STORY_DURATION = 8000;

type FilmPreview = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  coverAlt: string;
};

export function HomeFilm({ films }: { films: FilmPreview[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLButtonElement>(null);
  const viewerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen || !isPlaying || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % storySlides.length);
    }, STORY_DURATION);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  useEffect(() => {
    if (!isOpen) {
      cardRef.current?.focus();
      return;
    }
    viewerRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index + 1) % storySlides.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index - 1 + storySlides.length) % storySlides.length);
      }
      if (event.key === "Tab") {
        const focusable = viewerRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const closeStory = () => {
    setIsOpen(false);
    setIsPlaying(true);
    setActiveIndex(0);
  };

  return (
    <>
      <section id="studio-film" className="home-film-section section-pad" aria-labelledby="home-film-title">
        <div className="section-kicker">
          <span>03 / A LITTLE FILM</span>
          <span>THOUGHTS, IN FRAMES</span>
        </div>
        <div className="home-film-layout">
          <div className="home-film-copy">
            <span className="eyebrow">A MOMENT FROM THE STUDIO</span>
            <h2 id="home-film-title">Stories made of <span>feeling.</span></h2>
            <p>A few quiet frames on the ideas, details, and human moments that stay with us.</p>
            <p className="home-film-quote">“Good work gives a feeling somewhere to live.”</p>
          </div>
          <button
            type="button"
            ref={cardRef}
            className="home-film-card"
            onClick={() => setIsOpen(true)}
            aria-label="Play Stories made of feeling"
          >
            <img
              src={storySlides[0].image}
              alt=""
              loading="lazy"
            />
            <span className="home-film-card-shade" />
            <span className="home-film-play"><Play fill="currentColor" aria-hidden="true" /></span>
            <span className="home-film-card-label">
              <span>STUDIO STORIES</span>
              <strong>Stories made of feeling</strong>
              <small>3 frames · about 24 seconds</small>
            </span>
            <span className="home-film-duration">00:24</span>
          </button>
        </div>
        {films.length > 0 && (
          <div className="film-teaser-grid" aria-label="More studio films">
            {films.map((film, index) => (
              <article className="film-teaser" key={film.slug}>
                <span className="film-teaser-image">
                  <Link href={`/film/${film.slug}`} aria-label={`Watch ${film.title}`}>
                    <img src={film.cover} alt={film.coverAlt} loading="lazy" />
                  </Link>
                  <MusicImageButton trackIndex={0} />
                  <span className="film-teaser-index">FILM 0{index + 1}</span>
                </span>
                <Link className="film-teaser-meta" href={`/film/${film.slug}`}>
                  <span><strong>{film.title}</strong><small>{film.description}</small></span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {isOpen && (
        <div className="home-story-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeStory();
        }}>
          <section ref={viewerRef} tabIndex={-1} className="home-story-viewer" role="dialog" aria-modal="true" aria-label="Studio stories">
            <img className="home-story-image" src={storySlides[activeIndex].image} alt={storySlides[activeIndex].alt} />
            <div className="home-story-shade" />
            <div className="home-story-progress" aria-label={`Story ${activeIndex + 1} of ${storySlides.length}`}>
              {storySlides.map((slide, index) => (
                <span className="home-story-progress-track" key={slide.chapter}>
                  <span
                    className={index < activeIndex ? "is-complete" : index === activeIndex && isPlaying ? "is-current" : ""}
                    key={`${activeIndex}-${isPlaying}-${index}`}
                    style={index === activeIndex && isPlaying ? { animationDuration: `${STORY_DURATION}ms` } : undefined}
                  />
                </span>
              ))}
            </div>
            <div className="home-story-topline">
              <span>HATCAP® <i>·</i> STUDIO STORIES</span>
              <button type="button" onClick={closeStory} aria-label="Close stories"><X /></button>
            </div>
            <div className="home-story-content" aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, "0")} / {String(storySlides.length).padStart(2, "0")}</span>
              <h2>{storySlides[activeIndex].chapter}</h2>
              <p>“{storySlides[activeIndex].quote}”</p>
            </div>
            <div className="home-story-controls">
              <button type="button" onClick={() => setActiveIndex((index) => (index - 1 + storySlides.length) % storySlides.length)} aria-label="Previous story"><ArrowLeft /></button>
              <button type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? "Pause stories" : "Play stories"}>{isPlaying ? <Pause /> : <Play fill="currentColor" />}</button>
              <button type="button" onClick={() => setActiveIndex((index) => (index + 1) % storySlides.length)} aria-label="Next story"><ArrowRight /></button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
