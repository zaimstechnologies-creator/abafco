import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsContactCard, KsSplit } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.contact, "/ksa/contact", c.contactPage.image.src.src);
}

export default async function KsaContact({ params }: PageProps<"/[lang]/ksa/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const cp = c.contactPage;
  const phone = c.contact.phones[0] as string;

  return (
    <>
      <section className="ks-cohero">
        <div className="wrap">
          <div className="ks-cohero-head">
            <div>
              <Over>{c.labels.contact}</Over>
              <h1 className="t-h1 ks-display">{h(cp.hero.title)}</h1>
            </div>
            <div>
              <p className="t-lead" data-fx="">
                {cp.hero.body as string}
              </p>
              <p className="addr" data-fx="">
                {c.contact.location as string}
              </p>
            </div>
          </div>
          <div className="ks-cohero-stage">
            <div className="ks-cohero-img" data-fx="img">
              <Image src={cp.image.src} alt={cp.image.alt} fill sizes="(max-width: 1320px) 100vw, 1240px" priority placeholder="blur" />
            </div>
            <KsContactCard contact={c.contact} extraEmail={c.extraEmail} t={t} />
          </div>
        </div>
      </section>

      <Section>
        <KsSplit image={cp.office.image} reverse>
          <div className="ks-office">
            <Over>{cp.office.over}</Over>
            <h2 className="t-h2">{h(cp.office.title)}</h2>
            <p className="t-lead" data-fx="" style={{ marginTop: "1rem" }}>
              {cp.office.thanks}
            </p>
            <dl data-fx="kids">
              <div>
                <dt>{c.labels.address}</dt>
                <dd>{c.contact.location as string}</dd>
              </div>
              <div>
                <dt>{c.labels.headOffice}</dt>
                <dd>{cp.office.headOffice}</dd>
              </div>
              <div>
                <dt>{t.phone}</dt>
                <dd>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} dir="ltr">
                    {phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{t.email}</dt>
                <dd>
                  <a href={`mailto:${c.contact.email as string}`}>{c.contact.email as string}</a>
                  {", "}
                  <a href={`mailto:${c.extraEmail}`}>{c.extraEmail}</a>
                </dd>
              </div>
              <div>
                <dt>{c.labels.web}</dt>
                <dd dir="ltr">www.abaf.co</dd>
              </div>
              <div>
                <dt>{c.labels.cr}</dt>
                <dd dir="ltr">7051534308</dd>
              </div>
            </dl>
          </div>
        </KsSplit>
      </Section>
      <Motion />
    </>
  );
}
