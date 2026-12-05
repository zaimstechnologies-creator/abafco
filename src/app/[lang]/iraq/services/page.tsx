import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getIraq, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetails } from "@/components/sections/ServiceDetails";
import { ContactBand } from "@/components/sections/ContactBand";

export async function generateMetadata({ params }: PageProps<"/[lang]/iraq/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getIraq(lang);
  return pageMeta(lang, c.meta.services, "/iraq/services", c.services.items[0].image?.src);
}

export default async function IraqServices({ params }: PageProps<"/[lang]/iraq/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getIraq(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.services.intro} pendingLabel={t.pendingLabel} illustrative={t.illustrative} />
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <ServiceDetails items={c.services.items} t={t} />
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
