import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternates, hasLocale } from "@/lib/i18n";
import { getShared } from "@/content";
import { images } from "@/components/assets/images";
import { RegionSelector } from "@/components/sections/RegionSelector";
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

  // Landing shows Saudi Arabia and Iraq only (owner decision); the UAE site is still reachable by its URL
  const regions = [
    { key: "ksa" as const, flag: images.flags.saudi },
    { key: "iraq" as const, flag: images.flags.iraq },
  ].map(({ key, flag }) => ({
    key,
    flag,
    href: `/${lang}/${key}`,
    name: t.regionNames[key],
    sectors: t.selector.sectors[key],
  }));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-night via-night/80 to-transparent text-paper" style={{ viewTransitionName: "site-header" }}>
        <div className="container-site flex h-18 items-center justify-between">
          <Brand href={`/${lang}`} />
          <LangToggle lang={lang} label={t.otherLangLabel} className="text-paper/80" />
        </div>
      </header>
      <main id="main" className="bg-night">
        <RegionSelector
          regions={regions}
          t={{
            title: t.selector.title,
            subtitle: t.selector.subtitle,
            enter: t.selector.enter,
            mapLabel: t.selector.mapLabel,
            companyName: t.companyName,
            rights: t.rights,
          }}
        />
      </main>
    </>
  );
}
