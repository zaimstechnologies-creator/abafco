import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getShared, getUae } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { PendingServices } from "@/components/sections/PendingServices";
import { ContactBand } from "@/components/sections/ContactBand";

export async function generateMetadata({ params }: PageProps<"/[lang]/uae/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getUae(lang);
  return pageMeta(lang, c.meta.services, "/uae/services", c.services.image.src);
}

export default async function UaeServices({ params }: PageProps<"/[lang]/uae/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getUae(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.services.intro} pendingLabel={t.pendingLabel} image={c.services.image} illustrative={t.illustrative} />
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <PendingServices items={c.services.items} t={t} />
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
