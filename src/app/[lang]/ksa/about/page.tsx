import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { FactsGrid } from "@/components/sections/FactsGrid";
import { ContactBand } from "@/components/sections/ContactBand";
import { SplitLines } from "@/components/motion/SplitLines";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.about, "/ksa/about", c.about.image.src);
}

export default async function KsaAbout({ params }: PageProps<"/[lang]/ksa/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.about.intro} pendingLabel={t.pendingLabel} image={c.about.image} illustrative={t.illustrative} />

      <section className="py-24 sm:py-32">
        <div className="container-site">
          <FactsGrid items={c.about.facts} pendingLabel={t.pendingLabel} />

          <Reveal className="mt-24 grid gap-px bg-ink/15 sm:grid-cols-2">
            {c.about.points.map((p, i) => (
              <div key={p} data-reveal className="bg-sand p-8 sm:p-10">
                <span className="label text-navy">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 text-xl">{p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitLines>
              <h2 className="display text-4xl sm:text-5xl">{c.about.partner.title}</h2>
            </SplitLines>
          </div>
          <Reveal className="lg:col-span-5">
            <p data-reveal className="text-lg text-ink/75">
              {c.about.partner.body}
            </p>
          </Reveal>
        </div>
      </section>

      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
