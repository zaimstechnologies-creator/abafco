import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ReachList } from "@/components/sections/ReachList";
import { SectionHead } from "@/components/sections/SectionHead";
import { FactsGrid } from "@/components/sections/FactsGrid";
import { ContactBand } from "@/components/sections/ContactBand";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/reach">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.reach, "/iraq/reach", c.services.items[8].image?.src);
}

export default async function IraqReach({ params }: PageProps<"/[lang]/iraq/reach">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.reach.intro} pendingLabel={t.pendingLabel} image={c.services.items[8].image} illustrative={t.illustrative} />
      <section className="bg-night py-24 text-paper sm:py-32">
        <div className="container-site">
          <ReachList reach={c.reach} />
        </div>
      </section>
      <section className="bg-night-2 py-24 text-paper sm:py-32">
        <div className="container-site">
          <SectionHead intro={c.figures.intro} pendingLabel={t.pendingLabel} tone="dark" className="mb-14" />
          <FactsGrid items={c.figures.items} pendingLabel={t.pendingLabel} tone="dark" />
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
