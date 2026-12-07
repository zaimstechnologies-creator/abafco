import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getKsa } from "@/content";
import { RegionShell } from "@/components/layout/RegionShell";

export default async function KsaLayout({ children, params }: LayoutProps<"/[lang]/ksa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  return (
    <RegionShell lang={lang} region="ksa" nav={c.nav} contact={c.contact} footerNote={c.footerNote} footerText={c.footer}>
      {children}
    </RegionShell>
  );
}
