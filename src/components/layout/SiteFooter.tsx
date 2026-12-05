import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Contact, NavItem, Shared } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Brand } from "./Brand";

export function SiteFooter({
  lang,
  base,
  regionLabel,
  note,
  nav,
  contact,
  regions,
  t,
}: {
  lang: Locale;
  base: string;
  regionLabel: string;
  note: string;
  nav: NavItem[];
  contact: Contact;
  regions: { href: string; label: string; current: boolean }[];
  t: Shared;
}) {
  const year = 2026;
  return (
    <footer className="bg-night text-paper">
      <div className="container-site grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Brand href={base} sub={regionLabel} />
          <p className="mt-6 max-w-sm text-paper/70">{note}</p>
          <p className="mt-2 text-sm text-paper/50">{t.companyName}</p>
        </div>

        <nav aria-label={regionLabel} className="md:col-span-2">
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={base + item.href} className="text-paper/70 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 text-sm md:col-span-3">
          <p>
            <span className="label block text-paper/40">{t.email}</span>
            <Txt value={contact.email} pendingLabel={t.pendingLabel} />
          </p>
          {contact.phones.map((p, i) => (
            <p key={i}>
              {i === 0 && <span className="label block text-paper/40">{t.phone}</span>}
              {typeof p === "string" ? (
                <a href={`tel:${p.replace(/\s/g, "")}`} dir="ltr" className="hover:text-gold">
                  {p}
                </a>
              ) : (
                <Txt value={p} pendingLabel={t.pendingLabel} />
              )}
            </p>
          ))}
          <p>
            <span className="label block text-paper/40">{t.location}</span>
            <Txt value={contact.location} pendingLabel={t.pendingLabel} />
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="label text-paper/40">{t.regionsLabel}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {regions.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={r.current ? "text-gold" : "text-paper/70 hover:text-gold"}>
                  {r.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${lang}`} className="text-paper/50 hover:text-gold">
                {t.backToRegions}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-site flex flex-col gap-3 py-6 pe-24 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} ABAFCO — {t.companyName}. {t.rights}
          </p>
          <p className="max-w-xl">{t.imageryNote}</p>
        </div>
      </div>
    </footer>
  );
}
