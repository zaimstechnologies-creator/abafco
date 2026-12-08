import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Section } from "@/components/site/blocks";
import { h, Over } from "@/components/site/ui";
import { KsContactHero } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";
import { EnquiryForm } from "@/components/site/EnquiryForm";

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
      <KsContactHero
        over={c.labels.contact}
        title={cp.hero.title}
        lead={cp.hero.body as string}
        address={c.contact.location as string}
        image={cp.image}
        contact={c.contact}
        extraEmail={c.extraEmail}
        t={t}
      />

      <Section>
        <EnquiryForm to={phone} t={t} />
      </Section>

      <Section tone="surface">
        <div className="ks-office">
          <div className="ks-office-head" data-fx="">
            <div>
              <Over>{cp.office.over}</Over>
              <h2 className="t-h2">{h(cp.office.title)}</h2>
            </div>
            <p className="t-lead">{cp.office.thanks}</p>
          </div>
          <div className="ks-office-grid">
            <div className="ks-office-img" data-fx="img">
              <Image src={cp.office.image!.src} alt={cp.office.image!.alt} fill sizes="(max-width: 900px) 100vw, 560px" placeholder="blur" />
            </div>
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
        </div>
      </Section>
      <Motion />
    </>
  );
}
