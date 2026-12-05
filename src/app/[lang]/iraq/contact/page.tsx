import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ContactDetails } from "@/components/sections/ContactDetails";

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
      <PageHero intro={c.contactIntro} pendingLabel={t.pendingLabel} image={c.hero.image} illustrative={t.illustrative} />
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <ContactDetails contact={c.contact} t={t} />
        </div>
      </section>
    </>
  );
}
