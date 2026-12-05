import { regions, type Locale, type Region } from "@/lib/i18n";
import { getShared } from "@/content";
import type { Contact, NavItem } from "@/content/types";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { WhatsAppButton } from "./WhatsAppButton";

/** Header, footer and smooth scrolling shared by the three regional sites. */
export function RegionShell({
  lang,
  region,
  nav,
  contact,
  footerNote,
  children,
}: {
  lang: Locale;
  region: Region;
  nav: NavItem[];
  contact: Contact;
  footerNote: string;
  children: React.ReactNode;
}) {
  const t = getShared(lang);
  const base = `/${lang}/${region}`;
  const regionLinks = regions.map((r) => ({ href: `/${lang}/${r}`, label: t.regionNames[r], current: r === region }));

  return (
    <>
      <SmoothScroll />
      <SiteHeader
        lang={lang}
        base={base}
        regionLabel={t.regionNames[region]}
        nav={nav}
        regions={regionLinks}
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
      <SiteFooter
        lang={lang}
        base={base}
        regionLabel={t.regionNames[region]}
        note={footerNote}
        nav={nav}
        contact={contact}
        regions={regionLinks}
        t={t}
      />
      {contact.whatsapp && <WhatsAppButton number={contact.whatsapp} label={t.whatsapp} />}
    </>
  );
}
