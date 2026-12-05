import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getShared, getUae } from "@/content";
import { RegionHero } from "@/components/sections/RegionHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { FactsGrid } from "@/components/sections/FactsGrid";
import { PendingServices } from "@/components/sections/PendingServices";
import { ContactBand } from "@/components/sections/ContactBand";
import { LinkButton } from "@/components/ui/LinkButton";
import { Media } from "@/components/ui/Media";

export async function generateMetadata({ params }: PageProps<"/[lang]/uae">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getUae(lang);
  return pageMeta(lang, c.meta.home, "/uae", c.hero.image.src);
}

export default async function UaeHome({ params }: PageProps<"/[lang]/uae">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getUae(lang);
  const t = getShared(lang);
  const base = `/${lang}/uae`;

  return (
    <>
      <RegionHero
        kicker={c.hero.kicker}
        title={c.hero.title}
        image={c.hero.image}
        illustrative={t.illustrative}
        chapters={[{ label: t.regionNames.uae, statement: c.hero.body }]}
        scrollCue={t.selector.scrollCue}
        exitTone="paper"
      >
        <LinkButton href={`${base}/contact`} variant="light">
          {c.nav[3].label}
        </LinkButton>
      </RegionHero>

      <section className="bg-paper py-24 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead intro={c.about.intro} pendingLabel={t.pendingLabel} />
            <div className="mt-10">
              <LinkButton href={`${base}/about`} variant="ghost-dark">
                {t.readMore}
              </LinkButton>
            </div>
          </div>
          <Media img={c.about.image} label={t.illustrative} parallax sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] lg:col-span-6" />
        </div>
        <div className="container-site mt-20">
          <FactsGrid items={c.about.facts} pendingLabel={t.pendingLabel} />
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-site">
          <SectionHead intro={c.services.intro} pendingLabel={t.pendingLabel} className="mb-14" />
          <PendingServices items={c.services.items} t={t} />
        </div>
      </section>

      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
