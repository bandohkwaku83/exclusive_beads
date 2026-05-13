"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, startTransition } from "react";
import type { OrderPayload } from "@/lib/types";

const ORDER_STORAGE_KEY = "exclusive-beads-last-order";

function OrderConfirmationBody() {
  const searchParams = useSearchParams();
  const n = searchParams.get("n");
  const [order, setOrder] = useState<OrderPayload | null>(null);

  useEffect(() => {
    startTransition(() => {
      try {
        const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
        if (!raw || !n) return;
        const parsed = JSON.parse(raw) as OrderPayload;
        if (parsed.orderNumber === n) setOrder(parsed);
      } catch {
        setOrder(null);
      }
    });
  }, [n]);

  if (!n) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center sm:px-8">
        <p className="text-sm text-charcoal/65">
          Order reference lorem ipsum dolor sit missing adipiscing elit dummy.
        </p>
        <Link href="/shop" className="mt-6 inline-block text-burgundy underline">
          Return to shop
        </Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center sm:px-8">
        <p className="font-display text-2xl text-burgundy">Order {n}</p>
        <p className="mt-4 text-sm text-charcoal/65">
          Lorem adipiscing elit order session—cart checkout ipsum dolore bead shop
          contact reference adipiscing elit dolore eu dummy.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex border border-burgundy px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-burgundy hover:bg-burgundy hover:text-ivory"
        >
          Continue shopping cart
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
      <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">
        Lorem adipiscing
      </p>
      <h1 className="mt-4 font-display text-4xl text-burgundy sm:text-5xl">
        Your order adipiscing elit ipsum beads shop sit dolor receipt
      </h1>
      <p className="mt-4 text-lg text-charcoal/80">
        Order number{" "}
        <span className="font-display text-2xl text-burgundy">
          {order.orderNumber}
        </span>
      </p>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-charcoal/70">
        Dolor sit amet adipiscing elit order fascinator dress—we&apos;ll adipiscing
        shop payment delivery lorem ipsum beads cart dummy adipiscing.
      </p>

      <div className="mt-12 border border-burgundy/15 bg-white/80 p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
          Items
        </p>
        <ul className="mt-6 divide-y divide-charcoal/10">
          {order.lines.map((line, index) => (
            <li
              key={`${line.productId}-${line.color ?? ""}-${line.size ?? ""}-${index}`}
              className="flex gap-4 py-6 first:pt-0"
            >
              <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-charcoal/5">
                <Image
                  src={line.image}
                  alt={line.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-xl text-charcoal">{line.name}</p>
                <p className="mt-1 text-sm text-charcoal/55">
                  ${line.price.toFixed(0)} × {line.quantity}
                </p>
                {(line.color || line.size) && (
                  <p className="mt-2 text-[10px] uppercase tracking-widest text-charcoal/45">
                    {[line.color, line.size].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
              <p className="font-display text-xl text-burgundy">
                ${(line.price * line.quantity).toFixed(0)}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-baseline justify-between border-t border-charcoal/10 pt-8">
          <span className="text-sm uppercase tracking-[0.2em] text-charcoal/50">
            Total
          </span>
          <span className="font-display text-3xl text-burgundy">
            ${order.subtotal.toFixed(0)}
          </span>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/shop"
          className="inline-flex border border-burgundy px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-burgundy hover:bg-burgundy hover:text-ivory"
        >
          Continue browsing shop beads
        </Link>
      </div>
    </div>
  );
}

function ConfirmationFallback() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <div className="h-10 w-2/3 max-w-md animate-pulse rounded bg-charcoal/10" />
      <div className="mt-6 h-24 animate-pulse rounded bg-charcoal/10" />
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<ConfirmationFallback />}>
      <OrderConfirmationBody />
    </Suspense>
  );
}
