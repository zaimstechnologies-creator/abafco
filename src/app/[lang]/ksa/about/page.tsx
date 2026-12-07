import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsFlow, KsHero, KsSplit, KsTable } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.about, "/ksa/about", c.about.hero.image.src.src);
}

export default async function KsaAbout({ params }: PageProps<"/[lang]/ksa/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const a = c.about;

  return (
    <>
      <KsHero over={a.hero.over} title={a.hero.title} lead={a.hero.lead} image={a.hero.image} />

      <Section>
        <div className="ks-story" data-fx="kids">
          {a.story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <KsSplit image={a.vmImage}>
          <div className="ks-vm" data-fx="kids">
            <div>
              <h3>{c.labels.vision}</h3>
              <p>{a.vision}</p>
            </div>
            <div>
              <h3>{c.labels.mission}</h3>
              <p>{a.mission}</p>
            </div>
            <div>
              <h3>{c.labels.values}</h3>
              <ul className="pills">
                {a.values.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          </div>
        </KsSplit>
      </Section>

      <section className="section dark on-dark">
        <div className="wrap ks-glance">
          <div>
            <Over>{a.glance.over}</Over>
            <h2 className="t-h2">{c.names.main}</h2>
            <p className="t-lead" data-fx="" lang={c.names.otherLang} style={{ marginTop: "1rem" }}>
              {c.names.other}
            </p>
          </div>
          <dl data-fx="kids">
            {a.glance.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section>
        <div className="ks-where">
          <div className="ks-photo" data-fx="img">
            <Image src={a.where.image.src} alt={a.where.image.alt} fill sizes="(max-width: 900px) 100vw, 700px" placeholder="blur" />
          </div>
          <div className="ks-where-text on-dark">
            <Over>{a.where.over}</Over>
            <h2 className="t-h2">{h(a.where.title)}</h2>
            <p data-fx="">{a.where.body}</p>
            <div className="ks-photo" data-fx="img">
              <Image src={a.where.image2.src} alt={a.where.image2.alt} fill sizes="(max-width: 900px) 100vw, 460px" placeholder="blur" />
            </div>
            <small>{a.where.note}</small>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="head">
          <Over>{a.how.over}</Over>
          <h2 className="t-h2">{h(a.how.title)}</h2>
        </div>
        <KsFlow steps={a.how.steps} />
        <div className="ks-how">
          <div className="ks-panel navy" data-fx="">
            <h3 className="ks-gt">{a.how.hse.title}</h3>
            <ul className="ks-list">
              {a.how.hse.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
          <div className="ks-panel light" data-fx="">
            <h3 className="ks-gt">{a.how.sectors.title}</h3>
            <ul className="pills">
              {a.how.sectors.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p>{a.how.vision2030}</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="ks-reg">
          <div>
            <Over>{a.registration.over}</Over>
            <h2 className="t-h2">{h(a.registration.title)}</h2>
            <p className="lede" data-fx="">
              {a.registration.body}
            </p>
            <p className="addr" data-fx="">
              <b>{a.registration.address.label}</b>
              {a.registration.address.text}
            </p>
          </div>
          <KsTable cols={a.registration.cols} rows={a.registration.rows} />
        </div>
      </Section>

      <Section tone="surface">
        <div className="head">
          <Over>{a.certs.over}</Over>
          <h2 className="t-h2">{h(a.certs.title)}</h2>
          <p className="t-lead" data-fx="">
            {a.certs.body}
          </p>
        </div>
        <div className="ks-certs" data-fx="kids">
          {a.certs.items.map((x) => (
            <figure key={x.title}>
              <div className="frame">
                <Image src={x.image.src} alt={x.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px" placeholder="blur" />
              </div>
              <b>{x.title}</b>
              <small lang={c.names.otherLang}>{x.ar}</small>
              <small>{x.number}</small>
            </figure>
          ))}
        </div>
      </Section>

      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
