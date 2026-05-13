import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";

const shopLinks = [
  { href: "/shop", label: "All pieces" },
  { href: "/shop/clothing", label: "Clothing samples" },
] as const;

const categoryLinks = [
  { href: "/shop?category=beads", label: "Beads" },
  { href: "/shop?category=bags", label: "Bags" },
  { href: "/shop?category=fascinators", label: "Fascinators" },
] as const;

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative inline-flex min-h-11 w-fit max-w-full items-center rounded-md text-sm font-medium text-ivory/65 underline-offset-4 transition-colors duration-200 [-webkit-tap-highlight-color:transparent] hover:text-ivory active:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold/60 sm:min-h-0"
    >
      <span className="relative inline-block max-w-full break-words pr-1">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-gold to-gold/60 transition-[width] duration-300 ease-out group-hover:w-full" />
      </span>
    </Link>
  );
}

function FooterSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-gold/80 sm:text-[11px]">
        {title}
      </p>
      <ul className="mt-4 space-y-1 sm:mt-5 sm:space-y-2">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate mt-auto overflow-hidden bg-charcoal text-ivory supports-[padding:max(0px)]:pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_85%_-15%,rgba(107,26,42,0.55),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_100%,rgba(201,168,76,0.08),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

      <div className="relative z-10 h-1 bg-gradient-to-r from-burgundy via-gold/90 to-burgundy" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-11 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:gap-9 md:grid-cols-[minmax(0,320px)_1fr] md:items-start md:gap-x-10 md:gap-y-10 lg:grid-cols-12 lg:gap-x-8 xl:gap-x-10">
          <div className="min-w-0 lg:col-span-5 xl:col-span-4">
            <BrandMark
              theme="dark"
              size="large"
              className="items-start max-[380px]:flex-wrap max-[380px]:gap-2 sm:gap-3"
            />
            <p className="mt-5 max-w-prose text-[13px] leading-relaxed tracking-wide text-pretty text-ivory/55 sm:mt-4">
              <span className="text-gold/90">{BRAND_TAGLINE}</span>
              <span className="text-ivory/40"> · </span>
              Lorem ipsum adipiscing elit beads fascinator dress shop buy order.
            </p>
          </div>

          <nav
            className="min-w-0 border-t border-white/[0.05] pt-10 sm:border-t-0 sm:pt-0 md:border-0 lg:col-span-7 xl:col-span-8"
            aria-label="Footer"
          >
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 sm:gap-y-9 lg:max-w-xl lg:gap-x-10 xl:max-w-none">
              <FooterSection title="Shop">
                {shopLinks.map((link) => (
                  <li key={link.href} className="min-w-0">
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </FooterSection>
              <FooterSection title="Categories">
                {categoryLinks.map((link) => (
                  <li key={link.href + link.label} className="min-w-0">
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </FooterSection>
            </div>
          </nav>
        </div>

        <div className="mt-10 rounded-xl border border-white/[0.06] bg-white/[0.03] px-5 py-4 text-center backdrop-blur-sm sm:mt-11 sm:px-7 sm:py-5">
          <p className="text-[13px] font-medium tabular-nums text-ivory/50">
            © {year} <span className="text-ivory/75">{BRAND_NAME}</span>
          </p>
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-6 pt-2 sm:pb-7">
        <div className="h-px w-20 bg-gradient-to-r from-transparent via-gold/35 to-transparent sm:w-24" />
      </div>
    </footer>
  );
}
