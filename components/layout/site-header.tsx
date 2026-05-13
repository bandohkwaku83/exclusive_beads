"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { useCart } from "@/components/cart/cart-context";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
] as const;

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span
      className="relative flex h-5 w-6 flex-col items-center justify-center"
      aria-hidden
    >
      <span
        className={`absolute h-0.5 w-[1.375rem] rounded-full bg-charcoal transition duration-200 ease-out ${
          open ? "translate-y-0 rotate-45" : "-translate-y-2"
        }`}
      />
      <span
        className={`absolute h-0.5 w-[1.375rem] rounded-full bg-charcoal transition duration-150 ease-out ${
          open ? "scale-x-0 opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute h-0.5 w-[1.375rem] rounded-full bg-charcoal transition duration-200 ease-out ${
          open ? "translate-y-0 -rotate-45" : "translate-y-2"
        }`}
      />
    </span>
  );
}

/** Toolbar + drawer; header strip stays above backdrop so logo & toggle stay readable */
export function SiteHeader() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelId = useId();

  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setMobileOpen((open) => (open ? false : open));
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, close]);

  return (
    <header className="sticky top-0 z-50 isolate">
      <div className="relative z-[2] mx-auto flex max-w-7xl items-center justify-between gap-4 border-b border-burgundy/10 bg-ivory/95 px-4 py-4 backdrop-blur-md sm:px-8 md:gap-6">
        <BrandMark />

        <nav
          className="hidden md:flex md:items-center md:gap-8 md:text-sm md:font-medium md:uppercase md:tracking-widest md:text-charcoal/80"
          aria-label="Main"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative py-2 transition hover:text-burgundy ${
                pathname === l.href ? "text-burgundy" : ""
              }`}
            >
              {l.label}
              {l.href === "/cart" && cartCount > 0 && (
                <span className="absolute -right-5 top-1/2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-burgundy tabular-nums">
                  {cartCount}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-charcoal transition hover:bg-burgundy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy md:hidden [-webkit-tap-highlight-color:transparent]"
          aria-expanded={mobileOpen}
          aria-controls={panelId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <HamburgerIcon open={mobileOpen} />
        </button>
      </div>

      <div
        className={`md:hidden ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        {/* Below the header bar */}
        <div
          role="presentation"
          className={`fixed inset-x-0 bottom-0 top-20 z-0 bg-charcoal/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out md:hidden ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={close}
        />

        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`fixed right-0 top-20 z-[1] flex h-[calc(100dvh-5rem)] w-[min(85vw,20rem)] max-w-full flex-col rounded-tl-3xl rounded-bl-3xl border border-burgundy/10 bg-ivory shadow-[0_-4px_32px_-8px_rgba(44,44,44,0.12)] transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] md:hidden ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{
            paddingBottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          <nav
            className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 pt-5 sm:px-5"
            aria-label="Main mobile"
          >
            <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-charcoal/40">
              Navigate
            </p>
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className={`relative flex min-h-[3.25rem] items-center justify-between rounded-2xl px-4 py-2 text-[15px] font-medium uppercase tracking-[0.18em] transition [-webkit-tap-highlight-color:transparent] active:scale-[0.99] ${
                    active
                      ? "bg-burgundy/10 text-burgundy shadow-[inset_0_0_0_1px_rgba(107,26,42,0.08)]"
                      : "text-charcoal/85 active:bg-charcoal/[0.06]"
                  } `}
                >
                  <span>{l.label}</span>
                  {l.href === "/cart" && cartCount > 0 && (
                    <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-gold px-2 text-[11px] font-semibold tabular-nums text-burgundy">
                      {cartCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={close}
            tabIndex={mobileOpen ? 0 : -1}
            className="mx-4 mt-3 mb-5 shrink-0 rounded-2xl border border-burgundy/15 bg-ivory py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/70 transition hover:bg-burgundy/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:mx-5"
          >
            Close menu
          </button>
        </div>
      </div>
    </header>
  );
}
