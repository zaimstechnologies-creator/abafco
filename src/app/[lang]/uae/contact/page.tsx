import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getShared, getUae } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ContactDetails } from "@/components/sections/ContactDetails";

export async function generateMetadata({ params }: PageProps<"/[lang]/uae/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getUae(lang);
  return pageMeta(lang, c.meta.contact, "/uae/contact", c.hero.image.src);
}

export default async function UaeContact({ params }: PageProps<"/[lang]/uae/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getUae(lang);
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
