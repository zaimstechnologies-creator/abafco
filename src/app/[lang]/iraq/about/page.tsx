import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Cta, HeroAbout, Section } from "@/components/site/blocks";
import { Names, VisionMission } from "@/components/site/rows";
import { Checks, Head } from "@/components/site/ui";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.about, "/iraq/about", c.services.items[3].image?.src);
}

export default async function IraqAbout({ params }: PageProps<"/[lang]/iraq/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);
  const image = c.services.items[3].image ?? c.hero.image;

  return (
    <>
      <HeroAbout intro={c.about.intro} image={image} t={t} />

      <section className="section">
        <div className="wrap">
          <VisionMission about={c.about} />
          <div className="values">
            <h2 className="t-h3" data-fx="">
              {c.about.labels.values}
            </h2>
            <ul className="pills" data-fx="kids">
              {c.about.values.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section tone="surface">
        <Head over={c.clients.intro.kicker} title={c.clients.intro.title} lead={c.clients.intro.body} pendingLabel={t.pendingLabel} />
        <Names names={c.clients.names} />
        <div className="split top" style={{ marginTop: "clamp(3rem, 2rem + 3vw, 4.5rem)" }}>
          <h3 className="t-h3">{c.clients.whyLabel}</h3>
          <Checks items={c.clients.why} pendingLabel={t.pendingLabel} />
        </div>
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
