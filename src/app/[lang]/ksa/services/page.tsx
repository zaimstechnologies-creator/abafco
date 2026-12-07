import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, HeroServices, Section } from "@/components/site/blocks";
import { KsRows } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.services, "/ksa/services", c.home.hero.image.src.src);
}

export default async function KsaServices({ params }: PageProps<"/[lang]/ksa/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <HeroServices intro={c.services.hero} jump={c.services.items.map((s) => ({ id: s.id, label: s.nav }))} t={t} />
      <Section>
        <KsRows items={c.services.items} t={t} />
      </Section>
      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
