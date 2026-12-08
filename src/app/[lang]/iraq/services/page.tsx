import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { IqServicesHero } from "@/components/site/pages";
import { IraqServiceCards } from "@/components/site/IraqServiceCards";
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

  return (
    <>
      <IqServicesHero intro={c.services.intro} items={c.services.items} t={t} />

      <Section tone="surface">
        <div className="pg-intro-card" data-fx="">
          <p className="t-lead">{c.services.more}</p>
        </div>
        <IraqServiceCards items={c.services.items} cta={{ href: `${base}/contact`, label: c.heroCtas.contact }} t={t} />
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
