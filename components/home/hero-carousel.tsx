"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { HERO_SLIDES } from "@/lib/site-images";

const INTERVAL_MS = 6500;

const slides = HERO_SLIDES;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const count = slides.length;

  const goPrev = useCallback(() => {
    setActive((i) => (i - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActive((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => clearInterval(t);
  }, [count]);

  return (
    <>
      <div className="absolute inset-0 z-0">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              i === active ? "z-10 opacity-75" : "z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-8 z-[8] flex items-center justify-center gap-4 sm:bottom-10"
        role="group"
        aria-label="Hero image carousel"
      >
        <button
          type="button"
          aria-label="Previous slide"
          onClick={goPrev}
          className="pointer-events-auto hidden h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory/90 backdrop-blur-sm transition hover:border-gold hover:text-gold sm:flex"
        >
          <span aria-hidden className="text-lg leading-none">
            ‹
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1} of ${count}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className="flex h-10 w-10 items-center justify-center rounded-full"
            >
              <span
                className={`block h-2 w-2 rounded-full transition ${
                  i === active
                    ? "scale-125 bg-ivory"
                    : "bg-ivory/40 hover:bg-ivory/75"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          onClick={goNext}
          className="pointer-events-auto hidden h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory/90 backdrop-blur-sm transition hover:border-gold hover:text-gold sm:flex"
        >
          <span aria-hidden className="text-lg leading-none">
            ›
          </span>
        </button>
      </div>
    </>
  );
}
