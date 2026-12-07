import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { KsBanner, KsJump, KsRows } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/capabilities">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.capabilities, "/ksa/capabilities", c.capabilities.hero.image.src.src);
}

export default async function KsaDivisions({ params }: PageProps<"/[lang]/ksa/capabilities">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <KsBanner as="h1" {...c.capabilities.hero}>
        <KsJump label={c.labels.onThisPage} items={c.capabilities.items.map((d) => ({ id: d.id, label: d.nav }))} />
      </KsBanner>
      <Section>
        <KsRows items={c.capabilities.items} t={t} />
      </Section>
      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
