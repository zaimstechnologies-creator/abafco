import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { Section } from "@/components/site/blocks";
import { IqContactHero, OfficeCard } from "@/components/site/pages";
import { Motion } from "@/components/site/Motion";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.contact, "/iraq/contact", c.hero.image.src);
}

export default async function IraqContact({ params }: PageProps<"/[lang]/iraq/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <IqContactHero intro={c.contactIntro} contact={c.contact} t={t} />
      <Section>
        <EnquiryForm to={c.contact.phones[0] as string} t={t} />
      </Section>
      <Section tone="surface">
        <OfficeCard label={t.location} location={c.contact.location} image={c.hero.image} t={t} />
      </Section>
      <Motion />
    </>
  );
}
