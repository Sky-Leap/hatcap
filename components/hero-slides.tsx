"use client";

import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  variant?: "photo" | "wordmark";
};

const SLIDE_INTERVAL_MS = 8000;

export function HeroSlides({
  slides,
  onActiveVariantChange,
}: {
  slides: HeroSlide[];
  onActiveVariantChange?: (variant: HeroSlide["variant"]) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    onActiveVariantChange?.(slides[activeIndex]?.variant);
  }, [activeIndex, onActiveVariantChange, slides]);

  return (
    <>
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <div
            key={slide.src}
            className="hero-slide"
            data-active={isActive}
            aria-hidden={!isActive}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              className={
                slide.variant === "wordmark" ? "hero-slide-wordmark" : undefined
              }
            />
          </div>
        );
      })}
    </>
  );
}
