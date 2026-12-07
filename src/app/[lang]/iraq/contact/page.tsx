import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { HeroContact } from "@/components/site/blocks";
import { Motion } from "@/components/site/Motion";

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
      <HeroContact
        intro={c.contactIntro}
        contact={c.contact}
        t={t}
      />
      <Motion />
    </>
  );
}
