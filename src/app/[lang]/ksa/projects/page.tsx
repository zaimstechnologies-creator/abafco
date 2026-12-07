import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, HeroDark, Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsDoc, KsGallery } from "@/components/ksa/blocks";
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
      <HeroDark intro={p.hero} t={t}>
        <div className="ks-pad" />
      </HeroDark>

      <Section>
        {p.docs.map((d, k) => (
          <KsDoc key={d.title} image={d.image} reverse={k % 2 === 1}>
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

      <Section>
        <div className="head">
          <Over>{p.clients.over}</Over>
          <h2 className="t-h2">{h(p.clients.title)}</h2>
          <p className="t-lead" data-fx="">
            {p.clients.body}
          </p>
        </div>
        <ul className="names" data-fx="kids">
          {p.clients.names.map((n) => (
            <li key={n}>
              <bdi>{n}</bdi>
            </li>
          ))}
        </ul>
      </Section>

      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
