"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type StudioSlide = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
};

export function StudioImageCarousel({ slides }: { slides: StudioSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) return null;

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  return (
    <div
      className="studio-gallery"
      role="region"
      aria-label="Studio image gallery"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="studio-gallery-track"
        id="studio-image-track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            className="studio-gallery-slide"
            data-fit={slide.fit ?? "cover"}
            key={`${slide.src}-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={index !== activeIndex}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={index === 0 ? "eager" : "lazy"}
              draggable={false}
            />
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="studio-gallery-arrow studio-gallery-arrow--previous"
            aria-label="Previous Studio image"
            aria-controls="studio-image-track"
            onClick={showPrevious}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="studio-gallery-arrow studio-gallery-arrow--next"
            aria-label="Next Studio image"
            aria-controls="studio-image-track"
            onClick={showNext}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            Image {activeIndex + 1} of {slides.length}
          </span>
        </>
      )}
    </div>
  );
}
