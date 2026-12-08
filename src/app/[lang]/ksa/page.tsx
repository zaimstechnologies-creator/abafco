import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, HeadRow, Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsBand, KsBanner, KsCards, KsLogoStrip, KsSplit } from "@/components/ksa/blocks";
import { Story } from "@/components/site/story";
import { SaHero } from "@/components/site/SaHero";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.home, "/ksa", c.home.hero.image.src.src);
}

export default async function KsaHome({ params }: PageProps<"/[lang]/ksa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const base = `/${lang}/ksa`;
  const home = c.home;
  // Original "Panorama" hero: one tab per service line, photo and first sentence from that service
  const slides = home.lines.items.map((l, k) => {
    const s = c.services.items.find((x) => l.href.endsWith(`#${x.id}`))!;
    return { title: l.title, body: s.body!.split(/(?<=\.)\s/)[0], image: k === 0 ? home.hero.image : s.image!, href: `${base}${l.href}` };
  });

  return (
    <>
      <SaHero
        over={home.hero.over}
        title={home.hero.title}
        lead={home.hero.lead}
        quote={{ href: `${base}/contact`, label: t.requestQuote }}
        second={{ href: `${base}/services`, label: c.labels.ourServices }}
        slides={slides}
        clientsLabel={c.projects.clients.over}
        clients={c.projects.clients.names}
        labels={{ pause: t.pause, play: t.play, tablist: t.serviceLines }}
      />

      <KsLogoStrip label={c.projects.clients.over} names={c.projects.clients.names} />

      <Section>
        <KsSplit image={home.who.image}>
          <Over>{home.who.over}</Over>
          <h2 className="t-h2">{h(home.who.title)}</h2>
          <p className="t-lead" data-fx="">
            {home.who.body}
          </p>
        </KsSplit>
      </Section>

      <KsBand items={home.figures} t={t} />

      <Section tone="surface">
        <div className="head">
          <Over>{home.lines.over}</Over>
          <h2 className="t-h2">{h(home.lines.title)}</h2>
          <p className="t-lead" data-fx="">
            {home.lines.body}
          </p>
        </div>
        <Story
          more={t.moreDetails}
          items={home.lines.items.map((l, k) => ({
            id: l.href,
            kicker: l.kicker,
            title: l.title,
            chips: l.items,
            image: c.services.items.find((x) => l.href.endsWith(`#${x.id}`))?.image ?? slides[k].image,
            href: base + l.href,
          }))}
        />
      </Section>

      <Section>
        <HeadRow over={home.core.over} title={home.core.title} action={{ href: `${base}/services`, label: home.core.link }} />
        <KsCards items={c.services.items} href={(l) => `${base}/services#${l.id}`} />
      </Section>

      <KsBanner {...home.divisions} link={{ href: `${base}/capabilities`, label: home.divisions.link }} />

      <Cta intro={home.cta} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
