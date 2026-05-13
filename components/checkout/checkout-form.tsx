"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  resolveCartLines,
  useCart,
} from "@/components/cart/cart-context";
import type { OrderPayload } from "@/lib/types";

const PAYMENT_METHODS = [
  "Lorem Payment A",
  "Ipsum Payment B",
  "Dolor Pay on Delivery",
] as const;

const ORDER_STORAGE_KEY = "exclusive-beads-last-order";

export function CheckoutForm() {
  const router = useRouter();
  const { lines, subtotal, clearCart } = useCart();
  const rows = resolveCartLines(lines);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<(typeof PAYMENT_METHODS)[number]>("Lorem Payment A");

  if (rows.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <h1 className="font-display text-4xl text-burgundy">Checkout</h1>
        <p className="mt-4 text-sm text-charcoal/65">
          Lorem ipsum cart empty adipiscing elit—buy shop before order elit tempor
          dummy.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex border border-burgundy px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-burgundy hover:bg-burgundy hover:text-ivory"
        >
          Shop beads fascinator dress
        </Link>
      </div>
    );
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const orderNumber = `ZR-${Date.now().toString(36).toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const orderLines: OrderPayload["lines"] = rows.map((row) => ({
      productId: row.product.id,
      name: row.product.name,
      quantity: row.quantity,
      price: row.product.price,
      color: row.color,
      size: row.size,
      image: row.product.images[0],
    }));

    const payload: OrderPayload = {
      orderNumber,
      createdAt,
      customerName: customerName.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      address: address.trim(),
      city: city.trim(),
      notes: notes.trim(),
      paymentMethod,
      lines: orderLines,
      subtotal,
    };

    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(payload));
    clearCart();
    router.push(
      `/order/confirmation?n=${encodeURIComponent(orderNumber)}`
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <h1 className="font-display text-4xl text-burgundy sm:text-5xl">
        Place Order
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/65">
        Dolor sit amet adipiscing elit—order cart shop payment delivery eiusmod
        tempor ipsum lorem message adipiscing elit voluptate beads dummy notes.
      </p>

      <div className="mt-12 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <form
          onSubmit={onSubmit}
          className="space-y-8 border border-burgundy/10 bg-white/70 p-8 sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                Full name
              </span>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-2 w-full border border-charcoal/15 bg-ivory/80 px-4 py-3 text-sm outline-none ring-burgundy/30 focus:ring-2"
                placeholder="Lorem name placeholder"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                Phone
              </span>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 w-full border border-charcoal/15 bg-ivory/80 px-4 py-3 text-sm outline-none ring-burgundy/30 focus:ring-2"
                placeholder="+000 Lorem ipsum …"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                Lorem second line
              </span>
              <input
                required
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="mt-2 w-full border border-charcoal/15 bg-ivory/80 px-4 py-3 text-sm outline-none ring-burgundy/30 focus:ring-2"
                placeholder="Dolor same as phone lorem ipsum"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                Delivery address
              </span>
              <textarea
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-2 w-full resize-y border border-charcoal/15 bg-ivory/80 px-4 py-3 text-sm outline-none ring-burgundy/30 focus:ring-2"
                placeholder="Amet street adipiscing elit ipsum landmark dummy"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                City
              </span>
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-2 w-full border border-charcoal/15 bg-ivory/80 px-4 py-3 text-sm outline-none ring-burgundy/30 focus:ring-2"
                placeholder="Elit city adipiscing region ipsum"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                Order notes (lorem)
              </span>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2 w-full resize-y border border-charcoal/15 bg-ivory/80 px-4 py-3 text-sm outline-none ring-burgundy/30 focus:ring-2"
                placeholder="Lorem ipsum sizing beads fascinator dress order cart notes…"
              />
            </label>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-charcoal/45">
              Payment method
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {PAYMENT_METHODS.map((m) => (
                <label
                  key={m}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 text-xs uppercase tracking-wider ${
                    paymentMethod === m
                      ? "border-burgundy bg-burgundy text-ivory"
                      : "border-charcoal/15 text-charcoal/75 hover:border-burgundy"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    className="sr-only"
                    checked={paymentMethod === m}
                    onChange={() => setPaymentMethod(m)}
                  />
                  {m}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gold py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-burgundy transition hover:bg-burgundy hover:text-ivory"
          >
            Place Order
          </button>
        </form>

        <aside className="border border-charcoal/10 bg-charcoal text-ivory lg:sticky lg:top-28">
          <div className="border-b border-white/10 p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
              Order summary
            </p>
            <ul className="mt-6 space-y-6">
              {rows.map((row) => (
                <li key={row.id} className="flex gap-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden">
                    <Image
                      src={row.product.images[0]}
                      alt={row.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-snug">
                      {row.product.name}
                    </p>
                    <p className="mt-1 text-xs text-ivory/60">
                      Qty {row.quantity} · ${row.product.price.toFixed(0)} each
                    </p>
                    {(row.color || row.size) && (
                      <p className="mt-1 text-[10px] uppercase tracking-widest text-gold/80">
                        {[row.color, row.size].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <p className="shrink-0 font-display text-lg text-gold">
                    ${row.lineTotal.toFixed(0)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-baseline justify-between p-8">
            <span className="text-sm uppercase tracking-[0.2em] text-ivory/55">
              Total
            </span>
            <span className="font-display text-3xl text-gold">
              ${subtotal.toFixed(0)}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
