"use client";

import { useEffect, useRef, useState } from "react";

const ITEMS = [
  {
    quote:
      "Lorem ipsum dolor sit amet clutch beads shop elit tempor—consectetur adipiscing magna.",
    name: "A. Lorem",
    city: "Dolor City",
  },
  {
    quote:
      "Ipsum strands beads order cart—Exclusive Beads ut labore dummy text matching sit amet.",
    name: "B. Ipsum",
    city: "Elit Place",
  },
  {
    quote:
      "My fascinator dolor adipiscing elit sed do eiusmod dress shop tempor incididunt.",
    name: "C. Dolor",
    city: "Amet Falls",
  },
] as const;

export function TestimonialsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || visible) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-burgundy py-24 text-ivory md:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(201,168,76,0.18),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-gold/10 blur-3xl bead-glint-soft"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-charcoal/35 blur-3xl"
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.42em] text-gold">
          Lorem
        </p>
        <h2
          id="testimonials-heading"
          className={`mx-auto mt-4 max-w-2xl text-center font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-[2.35rem] motion-safe:transition-all motion-safe:duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          }`}
        >
          Ipsum dolor testimonials
        </h2>
        <p
          className={`mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-ivory/55 motion-safe:transition-all motion-safe:duration-700 motion-safe:delay-75 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          }`}
        >
          Sit amet consectetur adipiscing elit—beads fascinator dress shop ipsum
          dolor testimonials lorem tempor.
        </p>

        <div
          className={`mt-14 grid gap-6 sm:gap-7 md:grid-cols-3 md:gap-6 lg:gap-8 ${
            visible ? "testimonials-visible" : ""
          }`}
        >
          {ITEMS.map((t, index) => (
            <figure
              key={t.name}
              style={
                visible
                  ? { animationDelay: `${80 + index * 120}ms` }
                  : undefined
              }
              className="testimonial-card-anim group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-b from-ivory/[0.09] via-charcoal/20 to-charcoal/35 p-8 shadow-[0_24px_55px_-30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-500 ease-out will-change-transform motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_32px_70px_-28px_rgba(0,0,0,0.5)] md:p-9"
            >
              <span
                className="pointer-events-none absolute -left-1 top-4 select-none font-display text-7xl leading-none text-gold/[0.14] transition-all duration-500 group-hover:text-gold/25 motion-safe:group-hover:translate-x-1"
                aria-hidden
              >
                “
              </span>
              <div
                className="pointer-events-none absolute inset-0 opacity-0 bg-gradient-to-br from-gold/[0.06] via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden
              />

              <blockquote className="relative z-[1] mt-6 flex-1 font-display text-[1.05rem] leading-relaxed text-ivory/[0.94] sm:text-lg">
                {t.quote}
              </blockquote>
              <figcaption className="relative z-[1] mt-8 flex items-center gap-3 border-t border-ivory/10 pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold/35 to-gold/10 text-xs font-bold uppercase tracking-wider text-burgundy shadow-inner ring-2 ring-gold/20">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold/90">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs tracking-wide text-ivory/50">
                    {t.city}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
