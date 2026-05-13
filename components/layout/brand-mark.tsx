import Image from "next/image";
import Link from "next/link";
import { BRAND_LOGO_SRC, BRAND_NAME } from "@/lib/brand";

export function BrandMark({
  size = "default",
  theme = "light",
  className = "",
}: {
  size?: "default" | "large";
  theme?: "light" | "dark";
  className?: string;
}) {
  const textCls =
    theme === "light"
      ? "text-burgundy"
      : "text-gold";

  return (
    <Link
      href="/"
      className={`flex items-center gap-3 transition-opacity hover:opacity-85 ${textCls} ${className}`.trim()}
    >
      <Image
        src={BRAND_LOGO_SRC}
        alt=""
        width={200}
        height={size === "large" ? 52 : 44}
        className={
          size === "large"
            ? "h-11 w-auto max-w-[200px] object-contain object-left sm:h-[52px]"
            : "h-9 w-auto max-w-[180px] object-contain object-left sm:h-10 sm:max-w-[200px]"
        }
        priority
      />
      <span className="font-display text-lg tracking-[0.06em] sm:text-xl md:text-2xl">
        {BRAND_NAME}
      </span>
    </Link>
  );
}
