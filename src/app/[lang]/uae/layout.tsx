import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getUae } from "@/content";
import { RegionShell } from "@/components/layout/RegionShell";

export default async function UaeLayout({ children, params }: LayoutProps<"/[lang]/uae">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getUae(lang);
  return (
    <RegionShell lang={lang} region="uae" nav={c.nav} contact={c.contact} footerNote={c.footerNote}>
      {children}
    </RegionShell>
  );
}
