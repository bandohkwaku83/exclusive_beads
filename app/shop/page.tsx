import { Suspense } from "react";
import { ShopBrowse } from "@/components/shop/shop-browse";

function ShopFallback() {
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-ivory via-white to-[#f4f0e8]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="h-4 w-16 animate-pulse rounded-full bg-gold/25" />
        <div className="mt-4 h-11 max-w-lg animate-pulse rounded-lg bg-charcoal/10 sm:h-12" />
        <div className="mt-3 h-4 max-w-xl animate-pulse rounded bg-charcoal/[0.08]" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-charcoal/[0.06] bg-white/50 shadow-sm"
            >
              <div className="aspect-[3/4] animate-pulse bg-charcoal/[0.08]" />
              <div className="space-y-3 p-5">
                <div className="h-5 max-w-[14rem] w-full animate-pulse rounded bg-charcoal/10" />
                <div className="h-4 w-14 animate-pulse rounded bg-charcoal/[0.08]" />
                <div className="h-11 animate-pulse rounded-xl bg-charcoal/[0.07]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopBrowse />
    </Suspense>
  );
}
