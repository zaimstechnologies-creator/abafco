import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { ContactBand } from "@/components/sections/ContactBand";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/capabilities">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.capabilities, "/ksa/capabilities", c.capabilities.image.src);
}

export default async function KsaCapabilities({ params }: PageProps<"/[lang]/ksa/capabilities">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.capabilities.intro} pendingLabel={t.pendingLabel} image={c.capabilities.image} illustrative={t.illustrative} />
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <Reveal className="mb-20 grid gap-px bg-ink/15 md:grid-cols-3">
            {c.capabilities.pillars.map((p) => (
              <div key={p.title} data-reveal className="bg-sand py-8 md:px-8 md:first:ps-0">
                <h2 className="display text-2xl">{p.title}</h2>
                <p className="mt-3 text-ink/70">{p.body}</p>
              </div>
            ))}
          </Reveal>
          <CapabilityList items={c.capabilities.items} t={t} />
        </div>
      </section>
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
