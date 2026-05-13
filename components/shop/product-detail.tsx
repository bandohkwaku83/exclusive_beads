"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/cart/cart-context";
import { ProductCard } from "@/components/shop/product-card";

type Props = {
  product: Product;
  related: Product[];
};

export function ProductDetail({ product, related }: Props) {
  const { addLine } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [qty, setQty] = useState(1);

  const image = product.images[activeImage] ?? product.images[0];

  return (
    <article className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <nav className="text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
        <Link href="/shop" className="hover:text-burgundy">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-burgundy">{product.name}</span>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="space-y-4 lg:sticky lg:top-28">
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal/5">
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 55vw, 100vw"
              priority
            />
            <span className="shimmer-overlay" />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-16 overflow-hidden border-2 transition sm:h-24 sm:w-20 ${
                    activeImage === i
                      ? "border-burgundy"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">
            Lorem adipiscing elit bead piece
          </p>
          <h1 className="mt-3 font-display text-4xl text-burgundy sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl text-charcoal">${product.price.toFixed(0)}</p>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
            {product.description}
          </p>

          <div className="mt-8 space-y-6 border-t border-burgundy/10 pt-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                Color
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`border px-4 py-2 text-xs uppercase tracking-wider ${
                      color === c
                        ? "border-burgundy bg-burgundy text-ivory"
                        : "border-charcoal/15 text-charcoal/75 hover:border-burgundy"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {product.sizes && product.sizes.length > 0 && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                  Size
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`border px-4 py-2 text-xs uppercase tracking-wider ${
                        size === s
                          ? "border-burgundy bg-burgundy text-ivory"
                          : "border-charcoal/15 text-charcoal/75 hover:border-burgundy"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                  Quantity
                </p>
                <div className="mt-2 inline-flex items-center border border-charcoal/15">
                  <button
                    type="button"
                    className="px-3 py-2 text-sm hover:bg-charcoal/5"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span className="min-w-[2.5rem] text-center text-sm">{qty}</span>
                  <button
                    type="button"
                    className="px-3 py-2 text-sm hover:bg-charcoal/5"
                    onClick={() => setQty((q) => q + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                addLine({
                  productId: product.id,
                  color,
                  size: product.sizes ? size : undefined,
                  quantity: qty,
                })
              }
              className="w-full bg-gold py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-burgundy transition hover:bg-burgundy hover:text-ivory"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-burgundy/10 pt-16">
          <h2 className="font-display text-3xl text-burgundy">
            You may also buy
          </h2>
          <p className="mt-2 max-w-lg text-sm text-charcoal/65">
            Dolor ipsum adipiscing elit shop collection fascinator beads order cart
            lorem ipsum dolore eu fugiat nulla dummy.
          </p>
          <div className="mt-10 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
