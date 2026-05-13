"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CategorySlug } from "@/lib/types";
import { CATEGORY_LABELS, products } from "@/lib/products";
import { ProductCard } from "@/components/shop/product-card";

/** Shown in sidebar; `clothing` is excluded (use /shop/clothing for samples). */
const sidebarCategories: CategorySlug[] = ["beads", "bags", "fascinators"];

const ALL_CATEGORY_QUERY_SLUGS: CategorySlug[] = [
  ...sidebarCategories,
  "clothing",
];

const priceBands = [
  { id: "under" as const, label: "Under $100", min: "", max: "99" },
  { id: "mid" as const, label: "$100 – $200", min: "100", max: "200" },
  { id: "high" as const, label: "$200+", min: "200", max: "" },
];

function filterPillBase(active: boolean) {
  return `inline-flex items-center rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
    active
      ? "bg-burgundy text-ivory shadow-[0_6px_20px_-8px_rgba(107,26,42,0.45)]"
      : "border border-charcoal/10 bg-white/60 text-charcoal/70 hover:border-burgundy/25 hover:bg-white hover:text-burgundy"
  }`;
}

function categoryRowClass(active: boolean) {
  return `flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
    active
      ? "bg-burgundy text-ivory shadow-sm"
      : "text-charcoal/75 hover:bg-white/90 hover:text-burgundy"
  }`;
}

export function ShopBrowse() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") as CategorySlug | null;
  const min = searchParams.get("min");
  const max = searchParams.get("max");

  const priceBand =
    !min && max === "99"
      ? "under"
      : min === "100" && max === "200"
        ? "mid"
        : min === "200" && !max
          ? "high"
          : null;

  const filtered = useMemo(() => {
    let list = [...products];
    if (category && ALL_CATEGORY_QUERY_SLUGS.includes(category)) {
      list = list.filter((p) => p.category === category);
    }
    const minN = min ? Number(min) : NaN;
    const maxN = max ? Number(max) : NaN;
    if (!Number.isNaN(minN)) {
      list = list.filter((p) => p.price >= minN);
    }
    if (!Number.isNaN(maxN)) {
      list = list.filter((p) => p.price <= maxN);
    }
    return list;
  }, [category, min, max]);

  const buildHref = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("color");
    for (const [k, v] of Object.entries(patch)) {
      if (v === undefined || v === "") next.delete(k);
      else next.set(k, v);
    }
    const q = next.toString();
    return q ? `/shop?${q}` : "/shop";
  };

  const hasFilters = Boolean(category || priceBand);

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-b from-ivory via-white to-[#f4f0e8]">
      <div className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full bg-burgundy/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl bead-glint-soft" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:flex lg:gap-10 lg:py-16 xl:gap-14">
        <aside className="mb-12 lg:mb-0 lg:w-[17.5rem] lg:shrink-0 xl:w-72">
          <div className="lg:sticky lg:top-28">
            <div className="rounded-2xl border border-burgundy/[0.09] bg-white/70 p-6 shadow-[0_20px_50px_-35px_rgba(44,44,44,0.18)] backdrop-blur-sm sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">
                Refine
              </p>
              <p className="mt-2 font-display text-2xl font-medium tracking-tight text-burgundy">
                Collection
              </p>
              <p className="mt-3 text-xs leading-relaxed text-charcoal/52">
                Lorem ipsum consectetur shop filter category price beads fascinator
                dress cart dummy adipiscing.
              </p>

              <div className="mt-8 space-y-8 border-t border-burgundy/10 pt-8">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/40">
                    Category
                  </p>
                  <ul className="mt-3 flex flex-col gap-1">
                    <li>
                      <a
                        href={buildHref({ category: undefined })}
                        className={categoryRowClass(!category)}
                      >
                        <span>All</span>
                        {!category && (
                          <span className="text-[10px] opacity-80">●</span>
                        )}
                      </a>
                    </li>
                    {sidebarCategories.map((c) => (
                      <li key={c}>
                        <a
                          href={buildHref({ category: c })}
                          className={categoryRowClass(category === c)}
                        >
                          <span>{CATEGORY_LABELS[c]}</span>
                          {category === c && (
                            <span className="text-[10px] opacity-80">●</span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/40">
                    Price
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {priceBands.map((band) => (
                      <li key={band.id}>
                        <a
                          href={buildHref({ min: band.min, max: band.max })}
                          className={filterPillBase(priceBand === band.id)}
                        >
                          {band.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {priceBand && (
                    <a
                      href={buildHref({ min: undefined, max: undefined })}
                      className="mt-3 inline-flex text-[11px] font-medium text-gold underline-offset-4 transition hover:text-burgundy hover:underline"
                    >
                      Clear price
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="relative border-b border-burgundy/10 pb-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-gold">
              Shop
            </p>
            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-display text-4xl font-medium tracking-tight text-burgundy sm:text-5xl">
                  Shop beads bags fascinator dress
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/58 sm:text-base">
                  Dolor sit amet consectetur adipiscing elit collection buy order
                  beads fascinator clothing tempor eiusmod lorem ipsum cart shop
                  dummy sed.
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <span className="inline-flex rounded-full border border-burgundy/15 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy shadow-sm backdrop-blur-sm tabular-nums">
                  {filtered.length} pieces
                </span>
              </div>
            </div>

            {hasFilters && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/38">
                  Active
                </span>
                {category && (
                  <a
                    href={buildHref({ category: undefined })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/[0.06] px-3 py-1.5 text-[11px] font-medium text-charcoal ring-1 ring-charcoal/10 transition hover:bg-burgundy/10 hover:text-burgundy hover:ring-burgundy/15"
                  >
                    {CATEGORY_LABELS[category]}
                    <span className="text-charcoal/40" aria-hidden>
                      ×
                    </span>
                  </a>
                )}
                {priceBand && (
                  <a
                    href={buildHref({ min: undefined, max: undefined })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/[0.06] px-3 py-1.5 text-[11px] font-medium text-charcoal ring-1 ring-charcoal/10 transition hover:bg-burgundy/10 hover:text-burgundy hover:ring-burgundy/15"
                  >
                    {priceBands.find((b) => b.id === priceBand)?.label ??
                      "Price"}
                    <span className="text-charcoal/40" aria-hidden>
                      ×
                    </span>
                  </a>
                )}
                <Link
                  href="/shop"
                  className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold underline-offset-4 transition hover:text-burgundy hover:underline"
                >
                  Clear all
                </Link>
              </div>
            )}
          </header>

          {filtered.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-burgundy/20 bg-white/50 px-8 py-16 text-center shadow-inner">
              <p className="font-display text-xl text-burgundy">
                Nothing matches
              </p>
              <p className="mt-3 text-sm text-charcoal/55">
                No lorem adipiscing this filter — try another combination.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex rounded-full bg-burgundy px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition hover:bg-gold hover:text-burgundy"
              >
                View all
              </Link>
            </div>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
