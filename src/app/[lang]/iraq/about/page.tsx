import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { VisionMission } from "@/components/sections/VisionMission";
import { ContactBand } from "@/components/sections/ContactBand";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.about, "/iraq/about", c.services.items[3].image?.src);
}

export default async function IraqAbout({ params }: PageProps<"/[lang]/iraq/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.about.intro} pendingLabel={t.pendingLabel} image={c.services.items[3].image} illustrative={t.illustrative} />
      <section className="bg-night py-24 text-paper sm:py-32">
        <div className="container-site">
          <VisionMission about={c.about} />
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
