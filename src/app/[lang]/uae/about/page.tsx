import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getShared, getUae } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { FactsGrid } from "@/components/sections/FactsGrid";
import { ContactBand } from "@/components/sections/ContactBand";

export async function generateMetadata({ params }: PageProps<"/[lang]/uae/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getUae(lang);
  return pageMeta(lang, c.meta.about, "/uae/about", c.about.image.src);
}

export default async function UaeAbout({ params }: PageProps<"/[lang]/uae/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getUae(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.about.intro} pendingLabel={t.pendingLabel} image={c.about.image} illustrative={t.illustrative} />
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-site">
          <FactsGrid items={c.about.facts} pendingLabel={t.pendingLabel} />
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
