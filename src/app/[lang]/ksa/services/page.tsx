import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetails } from "@/components/sections/ServiceDetails";
import { ContactBand } from "@/components/sections/ContactBand";
import { SectionHead } from "@/components/sections/SectionHead";
import { LinkButton } from "@/components/ui/LinkButton";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.services, "/ksa/services", c.services.items[0].image?.src);
}

export default async function KsaServices({ params }: PageProps<"/[lang]/ksa/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.services.intro} pendingLabel={t.pendingLabel} illustrative={t.illustrative} />
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <ServiceDetails items={c.services.items} t={t} />
        </div>
      </section>
      <section className="bg-paper py-24">
        <div className="container-site flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead intro={{ kicker: c.capabilities.intro.kicker, title: c.capabilities.intro.title }} pendingLabel={t.pendingLabel} />
          <LinkButton href={`/${lang}/ksa/capabilities`} variant="dark">
            {t.explore}
          </LinkButton>
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
