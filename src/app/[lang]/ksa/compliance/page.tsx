import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsRecordHero } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/compliance">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.compliance, "/ksa/compliance", c.about.certs.items[0].image.src.src);
}

export default async function KsaCompliance({ params }: PageProps<"/[lang]/ksa/compliance">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const { registration, certs } = c.about;

  return (
    <>
      <KsRecordHero
        over={registration.over}
        title={registration.title}
        lead={registration.body}
        cols={registration.cols}
        rows={registration.rows}
        address={registration.address}
        shareholder={registration.shareholder}
      />

      <Section tone="surface">
        <div className="head">
          <Over>{certs.over}</Over>
          <h2 className="t-h2">{h(certs.title)}</h2>
          <p className="t-lead" data-fx="">
            {certs.body}
          </p>
        </div>
        <div className="ks-certs" data-fx="kids">
          {certs.items.map((certificate) => (
            <figure key={certificate.title}>
              <div className="frame">
                <Image
                  src={certificate.image.src}
                  alt={certificate.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px"
                  placeholder="blur"
                />
              </div>
              <b>{certificate.title}</b>
              <small lang={c.names.otherLang}>{certificate.ar}</small>
              <small>{certificate.number}</small>
            </figure>
          ))}
        </div>
      </Section>

      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
