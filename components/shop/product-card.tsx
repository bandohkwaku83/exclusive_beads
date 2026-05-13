"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/cart/cart-context";
import { QuickViewDialog } from "@/components/shop/quick-view-dialog";

type Props = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className = "" }: Props) {
  const { addLine } = useCart();
  const [open, setOpen] = useState(false);

  const primary = product.images[0];

  return (
    <>
      <article
        className={`group relative flex flex-col overflow-hidden rounded-2xl border border-burgundy/[0.07] bg-white/80 shadow-[0_12px_40px_-28px_rgba(44,44,44,0.2)] ring-1 ring-black/[0.02] transition duration-300 hover:-translate-y-0.5 hover:border-burgundy/12 hover:shadow-[0_24px_55px_-28px_rgba(107,26,42,0.18)] ${className}`}
      >
        <Link
          href={`/shop/${product.slug}`}
          className="relative block aspect-[3/4] overflow-hidden bg-charcoal/5"
        >
          <Image
            src={primary}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span className="shimmer-overlay opacity-70" />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setOpen(true);
            }}
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-full bg-ivory/95 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy opacity-0 shadow-[0_8px_30px_-12px_rgba(44,44,44,0.35)] ring-1 ring-charcoal/[0.06] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-gold hover:text-burgundy"
          >
            Quick view
          </button>
        </Link>
        <div className="flex flex-1 flex-col gap-4 px-5 pb-6 pt-5">
          <div className="min-w-0">
            <Link
              href={`/shop/${product.slug}`}
              className="font-display text-lg font-medium leading-snug text-charcoal transition hover:text-burgundy sm:text-xl"
            >
              {product.name}
            </Link>
            <p className="mt-2 text-[15px] font-medium tabular-nums tracking-tight text-charcoal/70">
              ${product.price.toFixed(0)}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              addLine({
                productId: product.id,
                color: product.colors[0],
                size: product.sizes?.[0],
                quantity: 1,
              })
            }
            className="mt-auto w-full rounded-xl border border-transparent bg-burgundy py-3.5 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory shadow-[0_8px_24px_-12px_rgba(107,26,42,0.45)] transition hover:bg-gold hover:text-burgundy hover:shadow-[0_12px_32px_-10px_rgba(201,168,76,0.35)]"
          >
            Add to Cart
          </button>
        </div>
      </article>

      <QuickViewDialog product={product} open={open} onOpenChange={setOpen} />
    </>
  );
}
