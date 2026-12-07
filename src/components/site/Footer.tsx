import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { isPending, type Contact, type NavItem, type Shared } from "@/content/types";
import { images } from "@/components/assets/images";
import { T } from "./ui";

export function Footer({
  lang,
  base,
  note,
  nav,
  contact,
  regions,
  t,
}: {
  lang: Locale;
  base: string;
  note: string;
  nav: NavItem[];
  contact: Contact;
  regions: { href: string; label: string }[];
  t: Shared;
}) {
  const year = 2026; // static: cacheComponents forbids new Date() in a prerendered component
  return (
    <footer className="footer">
      <Image className="footer-mark" src={images.brand.abafcoLogo} alt="" aria-hidden="true" sizes="420px" />
      <div className="wrap">
        <div className="cols" data-fx="kids">
          <div>
            <Link className="logo-tile" href={base}>
              <Image src={images.brand.abafcoLogo} alt="ABAFCO" sizes="120px" />
            </Link>
            <p style={{ marginTop: "1.25rem", maxWidth: "22rem" }}>{note}</p>
          </div>
          <div>
            <h2>{t.company}</h2>
            <ul>
              {nav.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={base + n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{nav[nav.length - 1].label}</h2>
            <ul>
              {!isPending(contact.email) && (
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
              {contact.phones.map((p, i) =>
                isPending(p) ? null : (
                  <li key={i}>
                    <a href={`tel:${p.replace(/\s/g, "")}`} dir="ltr">
                      {p}
                    </a>
                  </li>
                ),
              )}
              <li>
                <T v={contact.location} label={t.pendingLabel} />
              </li>
            </ul>
          </div>
          <div>
            <h2>{t.regionsLabel}</h2>
            <ul>
              {regions.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>{r.label}</Link>
                </li>
              ))}
              <li>
                <Link href={`/${lang}`}>{t.backToRegions}</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <div className="legal">
            <span>
              © {year} ABAFCO, {t.companyName}. {t.rights}
            </span>
            {t.imageryNote && <span>{t.imageryNote}</span>}
          </div>
        </div>
      </div>
    </footer>
  );
}
