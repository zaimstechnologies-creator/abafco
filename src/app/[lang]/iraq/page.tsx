import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { RegionHero } from "@/components/sections/RegionHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { VisionMission } from "@/components/sections/VisionMission";
import { FactsGrid } from "@/components/sections/FactsGrid";
import { ContactBand } from "@/components/sections/ContactBand";
import { ClientList } from "@/components/sections/ClientList";
import { LinkButton } from "@/components/ui/LinkButton";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.home, "/iraq", c.hero.image.src);
}

export default async function IraqHome({ params }: PageProps<"/[lang]/iraq">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);
  const base = `/${lang}/iraq`;

  return (
    <>
      <RegionHero
        kicker={c.hero.kicker}
        title={c.hero.title}
        body={c.hero.body}
        image={c.hero.image}
        illustrative={t.illustrative}
        chapters={["tanks", "camps", "catering", "fuel"].flatMap((id) => {
          const s = c.services.items.find((x) => x.id === id);
          return s && typeof s.summary === "string" ? [{ label: s.title, statement: s.summary, image: s.image }] : [];
        })}
        scrollCue={t.selector.scrollCue}
        exitTone="night"
      >
        <LinkButton href={`${base}/services`}>{t.explore}</LinkButton>
      </RegionHero>

      <section className="bg-night py-24 text-paper sm:py-32">
        <div className="container-site">
          <SectionHead intro={c.about.intro} pendingLabel={t.pendingLabel} tone="dark" className="mb-20" />
          <VisionMission about={c.about} />
        </div>
      </section>

      <section className="bg-night-2 py-24 text-paper sm:py-32">
        <div className="container-site">
          <SectionHead intro={c.services.intro} pendingLabel={t.pendingLabel} tone="dark" className="mb-16" />
          <ServiceIndex items={c.services.items} href={`${base}/services`} illustrative={t.illustrative} pendingLabel={t.pendingLabel} tone="dark" />
        </div>
      </section>

      <section className="bg-night py-24 text-paper sm:py-32">
        <div className="container-site">
          <SectionHead intro={c.figures.intro} pendingLabel={t.pendingLabel} tone="dark" className="mb-14" />
          <FactsGrid items={c.figures.items} pendingLabel={t.pendingLabel} tone="dark" />
          <div className="mt-14">
            <LinkButton href={`${base}/reach`} variant="ghost-light">
              {c.reach.intro.kicker}
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="bg-night-2 pt-24 pb-12 text-paper sm:pt-32 sm:pb-16">
        <div className="container-site">
          <ClientList clients={c.clients} pendingLabel={t.pendingLabel} />
        </div>
      </section>

      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} compactTop />
    </>
  );
}
