import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsDoc, KsDocsHero, KsGallery } from "@/components/ksa/blocks";
import { KsDocGrid } from "@/components/ksa/DocGrid";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.projects, "/ksa/projects", c.projects.gallery.items[0].image.src.src);
}

export default async function KsaTrackRecord({ params }: PageProps<"/[lang]/ksa/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const p = c.projects;

  return (
    <>
      <KsDocsHero
        over={p.hero.kicker}
        title={p.hero.title}
        lead={p.hero.body ?? ""}
        docs={p.docs.map((d, k) => ({ id: `doc-${k + 1}`, label: d.title, image: d.image }))}
      />

      <Section>
        {p.docs.map((d, k) => (
          <KsDoc key={d.title} id={`doc-${k + 1}`} image={d.image} media={<KsDocGrid items={d.items} labels={p.viewer} />} reverse={k % 2 === 1}>
            <Over>{d.over}</Over>
            <h2 className="t-h2">{h(d.title)}</h2>
            <p className="t-lead" data-fx="">
              {d.body}
            </p>
          </KsDoc>
        ))}
      </Section>

      <Section tone="surface">
        <div className="head">
          <Over>{p.gallery.over}</Over>
          <h2 className="t-h2">{h(p.gallery.title)}</h2>
        </div>
        <KsGallery items={p.gallery.items} />
      </Section>

      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
