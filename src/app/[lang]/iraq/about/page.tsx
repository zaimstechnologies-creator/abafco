import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { IqAboutHero, ItemCards } from "@/components/site/pages";
import { Names, VisionMission } from "@/components/site/rows";
import { Head } from "@/components/site/ui";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.about, "/iraq/about", c.about.image.src);
}

export default async function IraqAbout({ params }: PageProps<"/[lang]/iraq/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <IqAboutHero intro={c.about.intro} image={c.about.image} t={t} />

      <section className="section">
        <div className="wrap">
          <VisionMission about={c.about} />
          <div className="values">
            <h2 className="t-h3" data-fx="">
              {c.about.labels.values}
            </h2>
            <ItemCards items={c.about.values} />
          </div>
        </div>
      </section>

      <Section tone="surface">
        <Head over={c.clients.intro.kicker} title={c.clients.intro.title} lead={c.clients.intro.body} pendingLabel={t.pendingLabel} />
        <div className="pg-panel" data-fx="">
          <Names names={c.clients.names} />
        </div>
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
