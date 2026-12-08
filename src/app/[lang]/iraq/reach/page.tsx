import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { IqReachHero, StatCards } from "@/components/site/pages";
import { Head } from "@/components/site/ui";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/reach">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.reach, "/iraq/reach", c.hero.image.src);
}

export default async function IraqReach({ params }: PageProps<"/[lang]/iraq/reach">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <IqReachHero intro={c.reach.intro} countries={c.reach.countries} note={c.reach.note} t={t} />

      <Section tone="surface">
        <Head over={c.figures.intro.kicker} title={c.figures.intro.title} lead={c.figures.intro.body} pendingLabel={t.pendingLabel} />
        <StatCards items={c.figures.items} t={t} />
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
