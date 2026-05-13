"use client";

import Image from "next/image";
import Link from "next/link";
import { resolveCartLines, useCart } from "@/components/cart/cart-context";

export default function CartPage() {
  const { lines, setQuantity, removeLine, subtotal } = useCart();
  const rows = resolveCartLines(lines);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <h1 className="font-display text-4xl text-burgundy sm:text-5xl">Cart</h1>
      <p className="mt-3 max-w-xl text-sm text-charcoal/65">
        Lorem ipsum cart adipiscing elit—shop order message dolore eu fugiat
        cart checkout dummy text.
      </p>

      {rows.length === 0 ? (
        <div className="mt-14 border border-dashed border-charcoal/15 bg-white/50 p-12 text-center">
          <p className="text-charcoal/65">
            Dolor cart sit empty lorem adipiscing elit ipsum bead shop dummy.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex border border-burgundy px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-burgundy hover:bg-burgundy hover:text-ivory"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <ul className="divide-y divide-charcoal/10">
            {rows.map((row) => (
              <li
                key={row.id}
                className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/shop/${row.product.slug}`}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-charcoal/5 sm:w-40"
                >
                  <Image
                    src={row.product.images[0]}
                    alt={row.product.name}
                    fill
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/shop/${row.product.slug}`}
                    className="font-display text-xl text-charcoal hover:text-burgundy"
                  >
                    {row.product.name}
                  </Link>
                  <p className="mt-1 text-sm text-charcoal/55">
                    ${row.product.price.toFixed(0)} each
                  </p>
                  {(row.color || row.size) && (
                    <p className="mt-2 text-xs uppercase tracking-widest text-charcoal/45">
                      {row.color}
                      {row.color && row.size ? " · " : ""}
                      {row.size}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center border border-charcoal/15">
                      <button
                        type="button"
                        className="px-2 py-1 text-sm hover:bg-charcoal/5"
                        onClick={() =>
                          setQuantity(row.id, Math.max(0, row.quantity - 1))
                        }
                      >
                        −
                      </button>
                      <span className="min-w-[2rem] text-center text-sm">
                        {row.quantity}
                      </span>
                      <button
                        type="button"
                        className="px-2 py-1 text-sm hover:bg-charcoal/5"
                        onClick={() => setQuantity(row.id, row.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(row.id)}
                      className="text-[11px] uppercase tracking-widest text-gold hover:text-burgundy"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="font-display text-xl text-burgundy sm:text-right">
                  ${row.lineTotal.toFixed(0)}
                </p>
              </li>
            ))}
          </ul>

          <aside className="border border-burgundy/15 bg-white/70 p-8 lg:sticky lg:top-28">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
              Order summary
            </p>
            <div className="mt-6 flex items-baseline justify-between text-charcoal/80">
              <span>Subtotal</span>
              <span className="font-display text-2xl text-burgundy">
                ${subtotal.toFixed(0)}
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-charcoal/50">
              Sed ut expedita shipping order adipiscing elit lorem ipsum dolor cart
              sit amet consectetur dummy.
            </p>
            <Link
              href="/checkout"
              className="mt-8 flex w-full items-center justify-center bg-burgundy py-4 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-ivory transition hover:bg-gold hover:text-burgundy"
            >
              Proceed to Order
            </Link>
            <Link
              href="/shop"
              className="mt-4 block text-center text-[11px] uppercase tracking-widest text-charcoal/50 hover:text-burgundy"
            >
              Keep browsing shop
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
