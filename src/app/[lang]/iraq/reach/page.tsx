import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Cta, Facts, HeroDark, Section } from "@/components/site/blocks";
import { Head, num } from "@/components/site/ui";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/reach">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.reach, "/iraq/reach", c.services.items[8].image?.src);
}

export default async function IraqReach({ params }: PageProps<"/[lang]/iraq/reach">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <HeroDark intro={c.reach.intro} t={t}>
        <ul className="countries" data-fx="kids">
          {c.reach.countries.map((name, i) => (
            <li key={name}>
              <i>{num(i)}</i>
              <b>{name}</b>
            </li>
          ))}
        </ul>
        <p className="reach-note">{c.reach.note}</p>
      </HeroDark>

      <Section>
        <Head over={c.figures.intro.kicker} title={c.figures.intro.title} lead={c.figures.intro.body} pendingLabel={t.pendingLabel} />
        <Facts items={c.figures.items} t={t} four />
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
