import { regions, type Locale, type Region } from "@/lib/i18n";
import { getShared } from "@/content";
import type { Contact, NavItem, Shared } from "@/content/types";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { siteFonts } from "@/components/site/fonts";
import "@/components/site/site.css";

/** Header, footer, smooth scrolling and scroll animations shared by the regional sites (KSA, Iraq). */
export function RegionShell({
  lang,
  region,
  nav,
  contact,
  footerNote,
  base: baseOverride,
  footerText,
  children,
}: {
  lang: Locale;
  region: Region;
  nav: NavItem[];
  contact: Contact;
  footerNote: string;
  /** Site root when it differs from /lang/region (the KSA preview) */
  base?: string;
  /** Footer wording that differs from the shared text (the KSA preview) */
  footerText?: Partial<Shared>;
  children: React.ReactNode;
}) {
  const t = getShared(lang);
  const base = baseOverride ?? `/${lang}/${region}`;

  return (
    <div className={`site ${siteFonts}`}>
      <SmoothScroll />
      <Header
        lang={lang}
        base={base}
        regionLabel={t.regionNames[region]}
        nav={nav}
        regions={regions.map((r) => ({ href: `/${lang}/${r}`, label: t.regionShort[r], current: r === region }))}
        t={{
          menu: t.menu,
          close: t.close,
          requestQuote: t.requestQuote,
          regionsLabel: t.regionsLabel,
          backToRegions: t.backToRegions,
          otherLangLabel: t.otherLangLabel,
        }}
      />
      <main id="main">{children}</main>
      <Footer
        lang={lang}
        base={base}
        note={footerNote}
        nav={nav}
        contact={contact}
        regions={regions.map((r) => ({ href: `/${lang}/${r}`, label: t.regionNames[r] }))}
        t={footerText ? { ...t, ...footerText } : t}
      />
      {contact.whatsapp && (
        <a className="wa" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" />
          </svg>
        </a>
      )}
    </div>
  );
}
