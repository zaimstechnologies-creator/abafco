"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { swapLocale, type Locale } from "@/lib/i18n";

/** Links to the same page in the other language. */
export function LangToggle({ lang, label, className = "" }: { lang: Locale; label: string; className?: string }) {
  const pathname = usePathname();
  const to: Locale = lang === "ar" ? "en" : "ar";
  return (
    <Link
      href={swapLocale(pathname, to)}
      hrefLang={to}
      lang={to}
      className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm transition-colors hover:text-gold ${className}`}
    >
      {label}
    </Link>
  );
}
