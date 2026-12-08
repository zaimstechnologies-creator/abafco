import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsGallery, KsWorkHero } from "@/components/ksa/blocks";
import { KsDocGrid } from "@/components/ksa/DocGrid";
import { Motion } from "@/components/site/Motion";
import { ksaImages } from "@/components/assets/images/ksa";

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
  // Recognition group hidden on this page (owner, 2026-12-08); its content stays in the content files
  const docs = p.docs.filter((d) => d.image?.src !== ksaImages.trackRecognition);

  return (
    <>
      <KsWorkHero
        over={p.hero.kicker}
        title={p.hero.title}
        lead={p.hero.body ?? ""}
        wall={docs.flatMap((d) => d.items.map((it) => it.image))}
        docs={docs.map((d, k) => ({ id: `doc-${k + 1}`, over: d.over, label: d.title, count: d.items.length, image: d.image }))}
      />

      <Section tone="surface">
        {docs.map((d, k) => (
          <div key={d.title} id={`doc-${k + 1}`} className="ks-rsec">
            <div className="ks-rsec-head on-dark" data-fx="">
              <div>
                <Over>{d.over}</Over>
                <h2 className="t-h2">{h(d.title)}</h2>
              </div>
              <p className="t-lead">{d.body}</p>
            </div>
            <div className="ks-rsec-body">
              <KsDocGrid items={d.items} labels={p.viewer} />
            </div>
          </div>
        ))}
      </Section>

      <Section>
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
