import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { SparkleField } from "@/components/layout/sparkle-field";
import { CATEGORY_LABELS } from "@/lib/products";
import { BEADS_IMAGES, SITE_IMAGES } from "@/lib/site-images";
import type { CategorySlug } from "@/lib/types";

const CATEGORY_IMAGES: Record<CategorySlug, string> = {
  beads: BEADS_IMAGES.seedMix,
  bags: SITE_IMAGES.beadBag,
  clothing: SITE_IMAGES.hero,
  fascinators: SITE_IMAGES.editorial,
};

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden bg-charcoal text-ivory">
        <HeroCarousel />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-burgundy/40 via-charcoal/35 to-charcoal/55" />
        <SparkleField />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl flex-col justify-end px-5 pb-32 pt-32 sm:px-8 sm:pb-36 lg:pb-40">
          <h1 className="max-w-4xl font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Lorem ipsum adipiscing elit beads
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory/78 sm:text-base">
            Dolor sit amet consectetur—beads, fascinator dress, shop buy bags.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-gold px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-burgundy transition hover:bg-ivory"
            >
              Shop collection
            </Link>
            <Link
              href="/shop?category=beads"
              className="inline-flex items-center justify-center border border-ivory/40 px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-ivory transition hover:border-gold hover:text-gold"
            >
              View Beads
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory py-24 sm:py-28">
        <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl bead-glint-soft" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">
              Lorem section
            </p>
            <h2 className="mt-3 font-display text-4xl text-burgundy sm:text-5xl">
              Shop beads fascinator dress
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
              Ut enim ad minim veniam beadwork nostrud exercitation ullamco
              laboris nisi dummy text.
            </p>
          </div>

          <HomeCategoryGrid />
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-burgundy/10 bg-gradient-to-b from-white via-ivory to-[#f3eee6] py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-20 top-24 h-[28rem] w-[28rem] rounded-full bg-burgundy/[0.035] blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-0 h-72 w-[22rem] rounded-full bg-gold/12 blur-3xl bead-glint-soft" />
        <div className="pointer-events-none absolute right-1/4 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border border-gold/10" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-xl lg:text-left">
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
              Lorem rhythm
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight text-burgundy sm:text-5xl lg:text-[3.25rem]">
              How to order
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-charcoal/60 sm:text-base">
              Quis ipsum lorem adipiscing elit tempor—shop cart checkout order ut
              aliquip ex ea dummy commodo.
            </p>
          </div>

          <div className="mt-16 xl:grid xl:grid-cols-12 xl:items-start xl:gap-14">
            <div className="xl:col-span-7 lg:-ml-8 lg:pr-12">
              <ol className="mt-10 flex flex-col gap-5 sm:mt-14 sm:gap-6">
                {[
                  {
                    step: "01",
                    title: "Browse",
                    body: "Lorem ipsum dolor sit shop categories filter palette adipiscing elit sed do tempor.",
                  },
                  {
                    step: "02",
                    title: "Add to Cart",
                    body: "Eiusmod cart lorem ipsum—notes colors sizes Excepteur sint occaecat dummy text.",
                  },
                  {
                    step: "03",
                    title: "Place Order",
                    body: "Duis aute order irure notes payment delivery lorem adipiscing elit voluptate dummy.",
                  },
                ].map((item) => (
                  <li key={item.step}>
                    <div
                      className="group relative overflow-hidden rounded-2xl border border-burgundy/[0.08] bg-white/75 p-7 shadow-[0_14px_44px_-28px_rgba(44,44,44,0.2)] backdrop-blur-[2px] transition duration-300 after:pointer-events-none after:absolute after:inset-x-7 after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-gold/45 after:to-transparent hover:border-burgundy/13 hover:bg-white/90 hover:shadow-[0_20px_50px_-24px_rgba(107,26,42,0.14)] hover:after:via-gold/65 sm:p-8"
                    >
                      <div className="flex gap-6 sm:gap-8">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold/25 via-gold/12 to-transparent font-display text-2xl tabular-nums leading-none tracking-tight text-burgundy ring-1 ring-gold/20 ring-inset shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] sm:h-16 sm:w-16 sm:rounded-2xl sm:text-3xl">
                          {item.step}
                        </span>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <p className="font-display text-2xl text-charcoal sm:text-[1.65rem]">
                            {item.title}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative mt-12 xl:sticky xl:top-28 xl:col-span-5 xl:mt-0">
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[1.75rem] bg-charcoal shadow-[0_28px_80px_-28px_rgba(44,44,44,0.45)] ring-1 ring-black/10 ring-inset xl:mx-0 xl:max-w-none xl:aspect-[3/4]">
                <Image
                  src={SITE_IMAGES.beadBag}
                  alt="Dummy beads detail placeholder"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw"
                />
                <span className="shimmer-overlay" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-charcoal/30 via-transparent to-burgundy/15" />
                <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/15 bg-charcoal/40 px-5 py-4 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold/90">
                    Atelier rhythm
                  </p>
                  <p className="mt-2 font-display text-lg text-ivory/95">
                    From browse to beadwork
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full bg-burgundy px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-ivory shadow-[0_12px_40px_-16px_rgba(107,26,42,0.55)] transition hover:bg-gold hover:text-burgundy hover:shadow-[0_14px_48px_-12px_rgba(201,168,76,0.45)]"
            >
              Enter shop
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center rounded-full border border-charcoal/12 bg-white/60 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/70 backdrop-blur-sm transition hover:border-burgundy/25 hover:bg-white hover:text-burgundy"
            >
              View cart
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </>
  );
}

function HomeCategoryGrid() {
  const keys = Object.keys(CATEGORY_LABELS) as CategorySlug[];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {keys.map((cat, i) => (
        <Link
          key={cat}
          href={
            cat === "clothing" ? "/shop/clothing" : `/shop?category=${cat}`
          }
          className={`group relative overflow-hidden bg-charcoal ${
            i === 0 ? "lg:col-span-7 lg:row-span-2 min-h-[320px]" : ""
          } ${i === 1 ? "lg:col-span-5 min-h-[280px]" : ""} ${
            i === 2 ? "lg:col-span-5 min-h-[280px]" : ""
          } ${i === 3 ? "lg:col-span-7 min-h-[300px]" : ""}`}
        >
          <Image
            src={CATEGORY_IMAGES[cat]}
            alt={CATEGORY_LABELS[cat]}
            fill
            className="object-cover transition duration-[1.4s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent opacity-90 transition group-hover:opacity-95" />
          <span className="shimmer-overlay opacity-0 transition group-hover:opacity-100" />
          <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold/90">
              Shop
            </p>
            <p className="mt-2 font-display text-3xl text-ivory">
              {CATEGORY_LABELS[cat]}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-ivory/70 opacity-0 transition group-hover:opacity-100">
              {cat === "clothing"
                ? "Opens beaded cloth samples and studio notes."
                : "Lorem adipiscing elit beads fascinator hover—sit amet dummy copy."}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
