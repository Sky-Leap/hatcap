import type { CSSProperties } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  variant?: "photo" | "wordmark";
};

export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  return (
    <>
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className="hero-slide"
          aria-hidden="true"
          style={{
            animationDuration: `${slides.length * 4}s`,
            animationDelay: `${index === 0 ? 0 : (index - slides.length) * 4}s`,
          } as CSSProperties}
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
      ))}
    </>
  );
}
