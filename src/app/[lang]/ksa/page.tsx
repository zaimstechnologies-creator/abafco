import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { RegionHero } from "@/components/sections/RegionHero";
import { SectionHead } from "@/components/sections/SectionHead";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { ProjectStrip } from "@/components/sections/ProjectStrip";
import { Recognition } from "@/components/sections/Recognition";
import { ContactBand } from "@/components/sections/ContactBand";
import { SplitLines } from "@/components/motion/SplitLines";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";
import { Media } from "@/components/ui/Media";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.home, "/ksa", c.hero[0].image.src);
}

export default async function KsaHome({ params }: PageProps<"/[lang]/ksa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const base = `/${lang}/ksa`;

  return (
    <>
      <RegionHero
        kicker={c.name}
        title={c.hero[0].title}
        body={c.tagline}
        image={c.hero[0].image}
        illustrative={t.illustrative}
        chapters={c.hero.map((s) => ({ label: s.kicker, statement: s.body, image: s.image }))}
        scrollCue={t.selector.scrollCue}
        exitTone="sand"
      >
        <LinkButton href={`${base}/contact`}>{t.requestQuote}</LinkButton>
      </RegionHero>

      {/* Statement */}
      <section className="py-24 sm:py-36">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p data-reveal className="label text-navy">
              <span aria-hidden className="me-3 inline-block h-px w-8 bg-current align-middle" />
              {c.statement.kicker}
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <SplitLines>
              <h2 className="display text-4xl sm:text-5xl lg:text-6xl">{c.statement.title}</h2>
            </SplitLines>
            <Reveal className="mt-10 grid gap-10 md:grid-cols-2">
              <p data-reveal className="text-lg text-ink/75">
                {c.statement.body}
              </p>
              <ul data-reveal className="space-y-3 border-t border-ink/15 pt-6 md:border-t-0 md:border-s md:ps-8 md:pt-0">
                {c.about.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink/80">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mt-10">
              <span data-reveal className="inline-block">
                <LinkButton href={`${base}/about`} variant="ghost-dark">
                  {c.nav[1].label}
                </LinkButton>
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-site">
          <SectionHead intro={c.services.intro} pendingLabel={t.pendingLabel} className="mb-16" />
          <ServiceIndex items={c.services.items} href={`${base}/services`} illustrative={t.illustrative} pendingLabel={t.pendingLabel} />
          <div className="mt-12 flex flex-wrap gap-3">
            <LinkButton href={`${base}/services`} variant="dark">
              {t.viewAll}
            </LinkButton>
            <LinkButton href={`${base}/capabilities`} variant="ghost-dark">
              {c.capabilities.intro.kicker}
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-night text-paper">
        <div className="container-site pt-24 sm:pt-32">
          <SectionHead intro={c.projects.intro} pendingLabel={t.pendingLabel} tone="dark" />
        </div>
        <div className="py-16">
          <ProjectStrip
            items={c.projects.items}
            href={`${base}/projects`}
            labels={{ client: t.client, status: t.status, illustrative: t.illustrative, pendingLabel: t.pendingLabel }}
          />
        </div>
        <div className="container-site pb-24">
          <LinkButton href={`${base}/projects`} variant="ghost-light">
            {t.viewAll}
          </LinkButton>
        </div>
      </section>

      <Recognition data={c.recognition} t={t} />

      {/* Image interlude */}
      <Media img={c.about.image} label={t.illustrative} parallax className="h-[70svh]" />

      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
