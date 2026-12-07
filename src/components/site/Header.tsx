"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { swapLocale, type Locale } from "@/lib/i18n";
import type { NavItem } from "@/content/types";
import { images } from "@/components/assets/images";

type Props = {
  lang: Locale;
  base: string;
  regionLabel: string;
  nav: NavItem[];
  regions: { href: string; label: string; current: boolean }[];
  t: { menu: string; close: string; requestQuote: string; regionsLabel: string; backToRegions: string; otherLangLabel: string };
};

/** Sticky white header: logo + region, page links, KSA/Iraq switch, language, quote button; a menu panel under 1100px. */
export function Header({ lang, base, regionLabel, nav, regions, t }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const other: Locale = lang === "ar" ? "en" : "ar";

  // Close the menu after navigating
  if (open && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(pathname);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "" ? pathname === base : pathname.startsWith(base + href));
  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((v) => !v);
  };

  const switcher = (
    <div className="switch" aria-label={t.regionsLabel} role="group">
      {regions.map((r) => (
        <Link key={r.href} href={r.href} aria-current={r.current ? "true" : undefined}>
          {r.label}
        </Link>
      ))}
    </div>
  );
  const langLink = (
    <Link className="lang" href={swapLocale(pathname, other)} hrefLang={other} lang={other}>
      {t.otherLangLabel}
    </Link>
  );

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="brand" href={base}>
          <Image src={images.brand.abafcoLogo} alt="ABAFCO" sizes="120px" priority />
          <small>{regionLabel}</small>
        </Link>
        <nav className="nav" aria-label={regionLabel}>
          {nav.map((item) => (
            <Link key={item.href} href={base + item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="tools">
          {switcher}
          {langLink}
          <Link className="btn btn-primary" href={`${base}/contact`}>
            {t.requestQuote}
          </Link>
          <button type="button" className="burger" onClick={toggle} aria-expanded={open} aria-controls="site-menu" aria-label={open ? t.close : t.menu}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div id="site-menu" className="menu-panel" hidden={!open} data-lenis-prevent>
        <div className="wrap">
          <nav className="m-nav" aria-label={regionLabel}>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={base + item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="m-tools">
            {switcher}
            <Link className="lang" href={`/${lang}`}>
              {t.backToRegions}
            </Link>
          </div>
          <div className="m-tools">
            <Link className="btn btn-primary" href={`${base}/contact`}>
              {t.requestQuote}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
