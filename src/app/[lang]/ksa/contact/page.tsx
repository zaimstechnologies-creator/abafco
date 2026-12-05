import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { Media } from "@/components/ui/Media";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.contact, "/ksa/contact", c.contactImage.src);
}

export default async function KsaContact({ params }: PageProps<"/[lang]/ksa/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.contactIntro} pendingLabel={t.pendingLabel} illustrative={t.illustrative} />
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <ContactDetails contact={c.contact} t={t} />
        </div>
      </section>
      <Media img={c.contactImage} label={t.illustrative} parallax className="h-[60svh]" />
    </>
  );
}
