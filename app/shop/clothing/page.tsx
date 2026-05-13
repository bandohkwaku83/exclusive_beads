import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { BRAND_NAME } from "@/lib/brand";
import { SITE_IMAGES } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Clothing samples",
  description: `Shop clothing — beaded cloth samples · ${BRAND_NAME}`,
};

const galleryCardBase =
  "relative overflow-hidden bg-charcoal ring-1 ring-burgundy/10";

function gallerySpans(index: number) {
  if (index === 0) {
    return "sm:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[min(66vh,520px)]";
  }
  if (index === 1 || index === 2) {
    return "lg:col-span-5 min-h-[220px] sm:min-h-[250px]";
  }
  return "lg:col-span-4 min-h-[240px] sm:min-h-[270px]";
}

export default function ClothingSamplesPage() {
  const clothing = products.filter((p) => p.category === "clothing");

  const gallery = clothing.flatMap((p) =>
    p.images.map((src, i) => ({
      key: `${p.id}-${src}-${i}`,
      src,
      caption: p.name,
    }))
  );

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-ivory">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.hero}
            alt=""
            fill
            className="object-cover opacity-35"
            sizes="100vw"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/90 to-burgundy/35" />
          <div className="pointer-events-none absolute -left-24 top-0 h-[120%] w-1/2 skew-x-6 bg-gradient-to-r from-gold/[0.07] to-transparent" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-gold/15 blur-3xl bead-glint-soft" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-ivory/55"
          >
            <Link
              href="/"
              className="transition-colors hover:text-gold"
            >
              Home
            </Link>
            <span className="text-ivory/25" aria-hidden>
              /
            </span>
            <Link href="/shop" className="transition-colors hover:text-gold">
              Shop
            </Link>
            <span className="text-ivory/25" aria-hidden>
              /
            </span>
            <span className="text-gold">Clothing</span>
          </nav>

          <div className="mt-12 max-w-3xl lg:max-w-4xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
              Samples
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.06] tracking-tight text-ivory sm:text-5xl lg:text-[3.5rem]">
              Beaded cloth
              <span className="mt-2 block text-ivory/80 sm:mt-1 sm:inline sm:before:mx-3 sm:before:text-ivory/35 sm:before:content-['·']">
                studio gallery
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-ivory/72 sm:text-base">
              We make beading on cloths for weddings, wedding outfits, or any
              occasion — mostly we do beads on cloths.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#gallery"
                className="inline-flex items-center justify-center border border-ivory/35 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-ivory transition hover:border-gold hover:text-gold"
              >
                Scroll samples
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-burgundy/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute bottom-20 right-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div id="gallery">
            <div className="grid auto-rows-auto grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
              {gallery.map((item, index) => (
                <figure
                  key={item.key}
                  className={`${galleryCardBase} ${gallerySpans(index)}`}
                >
                  <div className="absolute inset-0" aria-hidden>
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <span className="shimmer-overlay opacity-25" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent opacity-90" />
                  </div>
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] p-5 sm:p-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-gold/90">
                      Beaded cloth
                    </p>
                    <p className="mt-2 font-display text-xl leading-snug text-ivory sm:text-2xl">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
