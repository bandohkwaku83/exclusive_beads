"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/cart/cart-context";

type Props = {
  product: Product;
  open: boolean;
  onOpenChange: (v: boolean) => void;
};

export function QuickViewDialog({ product, open, onOpenChange }: Props) {
  const { addLine } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-ivory shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="absolute right-3 top-3 z-20 border border-charcoal/15 bg-ivory/95 px-3 py-1 text-xs uppercase tracking-widest text-charcoal hover:border-burgundy hover:text-burgundy"
        >
          Close
        </button>
        <div className="relative aspect-square md:aspect-auto md:min-h-[420px]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <span className="shimmer-overlay" />
        </div>
        <div className="flex flex-col gap-6 p-8 md:p-10">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
              Quick view
            </p>
            <h2 className="mt-2 font-display text-3xl text-burgundy">
              {product.name}
            </h2>
            <p className="mt-3 text-lg text-charcoal/80">
              ${product.price.toFixed(0)}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-charcoal/70">
            {product.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/shop/${product.slug}`}
              className="inline-flex border border-burgundy px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy hover:bg-burgundy hover:text-ivory"
              onClick={() => onOpenChange(false)}
            >
              Tempor adipiscing elit bead details shop
            </Link>
            <button
              type="button"
              onClick={() => {
                addLine({
                  productId: product.id,
                  quantity: 1,
                });
                onOpenChange(false);
              }}
              className="inline-flex border border-transparent bg-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy hover:bg-burgundy hover:text-ivory"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
