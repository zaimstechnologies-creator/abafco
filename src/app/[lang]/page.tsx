import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternates, hasLocale } from "@/lib/i18n";
import { getIraq, getKsa, getShared, getUae } from "@/content";
import { MapJourney } from "@/components/sections/MapJourney";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Brand } from "@/components/layout/Brand";
import { LangToggle } from "@/components/layout/LangToggle";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getShared(lang);
  return {
    title: { absolute: `ABAFCO — ${t.companyName}` },
    description: `${t.selector.title} ${t.selector.subtitle}`,
    alternates: alternates(lang),
  };
}

export default async function RegionSelectorPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getShared(lang);

  const ksa = getKsa(lang);
  const iraq = getIraq(lang);
  const uae = getUae(lang);
  const regions = [
    { region: "ksa" as const, image: ksa.hero[0].image, body: ksa.meta.home.description },
    { region: "iraq" as const, image: iraq.hero.image, body: iraq.meta.home.description },
    { region: "uae" as const, image: uae.hero.image, body: uae.meta.home.description },
  ].map(({ region, image, body }) => ({
    key: region,
    href: `/${lang}/${region}`,
    name: t.regionNames[region],
    short: t.regionShort[region],
    sectors: t.selector.sectors[region],
    body,
    image,
  }));

  return (
    <>
      <SmoothScroll />
      <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-night via-night/80 to-transparent text-paper"style={{ viewTransitionName: "site-header" }}>
        <div className="container-site flex h-18 items-center justify-between">
          <Brand href={`/${lang}`} />
          <LangToggle lang={lang} label={t.otherLangLabel} className="text-paper/80" />
        </div>
      </header>
      <main id="main" className="bg-night">
        <MapJourney
          regions={regions}
          t={{
            title: t.selector.title,
            subtitle: t.selector.subtitle,
            enter: t.selector.enter,
            scrollCue: t.selector.scrollCue,
            illustrative: t.illustrative,
            imageryNote: t.imageryNote,
            companyName: t.companyName,
            rights: t.rights,
          }}
        />
      </main>
    </>
  );
}
