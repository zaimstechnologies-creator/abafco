import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { images } from "@/components/assets/images";
import { isPending, type Img } from "@/content/types";
import { IqHero } from "@/components/site/IqHero";
import { Cta, HeadRow, Section } from "@/components/site/blocks";
import { Story } from "@/components/site/story";
import { Names, VisionMission } from "@/components/site/rows";
import { Head, h, More, Over, T } from "@/components/site/ui";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.home, "/iraq", c.hero.image.src);
}

export default async function IraqHome({ params }: PageProps<"/[lang]/iraq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);
  const base = `/${lang}/iraq`;
  const withImage = c.services.items.filter((s): s is typeof s & { image: Img } => !!s.image);
  const featured = withImage.filter((s) => s.id in c.heroServices);

  return (
    <>
      <IqHero
        over={`${c.name} · ${c.place}`}
        title={h(c.hero.title)}
        lead={c.hero.body}
        image={{ src: images.iraq.sunsetStructure.src, alt: "" }}
        primary={{ href: `${base}/services`, label: c.heroCtas.services }}
        second={{ href: `${base}/contact`, label: c.heroCtas.contact }}
        services={featured.map((s) => ({ href: `${base}/services#${s.id}`, title: s.title, note: c.heroServices[s.id], image: s.image }))}
        figures={c.figures.items.flatMap((f) => (isPending(f.value) ? [] : [{ value: f.value, label: f.label }]))}
        labels={{ previous: t.previous, next: t.next, of: t.of }}
      />

      <section className="section surface">
        <div className="wrap split top">
          <div>
            <Over>{c.about.intro.kicker}</Over>
            <h2 className="t-h2" style={{ marginTop: "1.25rem" }}>
              {h(c.about.intro.title)}
            </h2>
            {c.about.intro.body && (
              <p data-fx="" style={{ marginTop: "1.25rem" }}>
                <T v={c.about.intro.body} label={t.pendingLabel} />
              </p>
            )}
            <p style={{ marginTop: "2rem" }} data-fx="">
              <More href={`${base}/about`}>{t.readMore}</More>
            </p>
          </div>
          <VisionMission about={c.about} />
        </div>
      </section>

      <Section>
        <HeadRow over={c.services.intro.kicker} title={c.services.intro.title} action={{ href: `${base}/services`, label: t.viewAll }} />
        <Story
          more={t.readMore}
          items={withImage.map((s) => ({ id: s.id, title: s.title, body: <T v={s.summary} label={t.pendingLabel} />, image: { ...s.image, alt: "" }, href: `${base}/services#${s.id}` }))}
        />
      </Section>

      <Section tone="surface">
        <Head over={c.clients.intro.kicker} title={c.clients.intro.title} lead={c.clients.intro.body} pendingLabel={t.pendingLabel} />
        <Names names={c.clients.names} />
      </Section>

      <Cta intro={c.contactIntro} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
