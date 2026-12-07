import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Cta, HeroServices, Section } from "@/components/site/blocks";
import { ServiceRows, TextCards } from "@/components/site/rows";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.services, "/iraq/services", c.services.items[0].image?.src);
}

export default async function IraqServices({ params }: PageProps<"/[lang]/iraq/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);
  const base = `/${lang}/iraq`;
  const withImage = c.services.items.filter((s) => s.image);
  const textOnly = c.services.items.filter((s) => !s.image);

  return (
    <>
      <HeroServices
        intro={c.services.intro}
        jump={c.services.items.map((s) => ({ id: s.id, label: s.title }))}
        t={t}
      />

      <Section>
        <ServiceRows items={withImage} cta={{ href: `${base}/contact`, label: c.heroCtas.contact }} t={t} />
      </Section>

      <Section tone="surface">
        <TextCards items={textOnly} t={t} start={withImage.length} />
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
