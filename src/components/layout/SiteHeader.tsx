"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { NavItem } from "@/content/types";
import { Brand } from "./Brand";
import { LangToggle } from "./LangToggle";

type Props = {
  lang: Locale;
  base: string;
  regionLabel: string;
  nav: NavItem[];
  regions: { href: string; label: string; current: boolean }[];
  t: { menu: string; close: string; requestQuote: string; regionsLabel: string; backToRegions: string; otherLangLabel: string };
};

/** Fixed header: transparent over the dark page top, solid night once scrolled. */
export function SiteHeader({ lang, base, regionLabel, nav, regions, t }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "" ? pathname === base : pathname.startsWith(base + href));
  const close = () => setOpen(false);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 text-paper transition-colors duration-500 ${
        scrolled || open ? "bg-night/92 backdrop-blur-md" : "bg-gradient-to-b from-night/70 to-transparent"
      }`}
    >
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <Brand href={base} sub={regionLabel} />

        <nav aria-label={regionLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={base + item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative inline-flex min-h-11 items-center px-3 text-sm text-paper/80 transition-colors hover:text-paper aria-[current=page]:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <details className="group relative hidden md:block">
            <summary className="label flex min-h-11 cursor-pointer list-none items-center rounded-full px-3 text-paper/80 hover:text-gold [&::-webkit-details-marker]:hidden">
              {t.regionsLabel}
            </summary>
            <ul className="absolute end-0 top-full mt-2 w-60 rounded-sm border border-paper/10 bg-night p-2 shadow-2xl">
              {regions.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    aria-current={r.current ? "true" : undefined}
                    className="flex min-h-11 items-center rounded-sm px-3 text-sm text-paper/80 hover:bg-night-2 hover:text-paper aria-[current=true]:text-gold"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
              <li className="mt-1 border-t border-paper/10 pt-1">
                <Link href={`/${lang}`} className="flex min-h-11 items-center rounded-sm px-3 text-sm text-paper/60 hover:text-paper">
                  {t.backToRegions}
                </Link>
              </li>
            </ul>
          </details>
          <LangToggle lang={lang} label={t.otherLangLabel} className="text-paper/80" />
          <Link
            href={`${base}/contact`}
            className="ms-2 hidden min-h-11 items-center rounded-full bg-gold px-5 text-sm font-medium text-night transition-colors hover:bg-gold-soft sm:inline-flex"
          >
            {t.requestQuote}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="ms-1 grid size-11 place-items-center rounded-full lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            <span className="sr-only">{open ? t.close : t.menu}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        data-lenis-prevent
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-paper/10 bg-night lg:hidden"
      >
        <nav aria-label={regionLabel} className="container-site py-8">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={base + item.href}
                  onClick={close}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="display flex min-h-14 items-baseline gap-4 text-4xl text-paper aria-[current=page]:text-gold"
                >
                  <span className="label text-paper/40">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label mt-10 text-paper/50">{t.regionsLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {regions.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  onClick={close}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${
                    r.current ? "border-gold text-gold" : "border-paper/20 text-paper/80"
                  }`}
                >
                  {r.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${lang}`} onClick={close} className="inline-flex min-h-11 items-center px-4 text-sm text-paper/60">
                {t.backToRegions}
              </Link>
            </li>
          </ul>
          <Link
            href={`${base}/contact`}
            onClick={close}
            className="mt-10 inline-flex min-h-12 items-center rounded-full bg-gold px-6 text-sm font-medium text-night"
          >
            {t.requestQuote}
          </Link>
        </nav>
      </div>
    </header>
  );
}
