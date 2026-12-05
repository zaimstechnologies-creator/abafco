import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getIraq } from "@/content";
import { RegionShell } from "@/components/layout/RegionShell";

export default async function IraqLayout({ children, params }: LayoutProps<"/[lang]/iraq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  return (
    <RegionShell lang={lang} region="iraq" nav={c.nav} contact={c.contact} footerNote={c.footerNote}>
      {children}
    </RegionShell>
  );
}
