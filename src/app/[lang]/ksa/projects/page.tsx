import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectCases } from "@/components/sections/ProjectCases";
import { Recognition } from "@/components/sections/Recognition";
import { ContactBand } from "@/components/sections/ContactBand";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.projects, "/ksa/projects", c.projects.items[0].image.src);
}

export default async function KsaProjects({ params }: PageProps<"/[lang]/ksa/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);

  return (
    <>
      <PageHero intro={c.projects.intro} pendingLabel={t.pendingLabel} illustrative={t.illustrative} />
      <section className="bg-night pb-24 text-paper">
        <Reveal className="container-site grid gap-px bg-paper/10 md:grid-cols-3">
          {c.projects.segments.map((s) => (
            <div key={s.title} data-reveal className="bg-night p-8 md:first:ps-0">
              <h2 className="display text-2xl text-gold">{s.title}</h2>
              <p className="mt-4 text-paper/70">{s.body}</p>
            </div>
          ))}
        </Reveal>
      </section>
      <section className="py-8">
        <div className="container-site">
          <ProjectCases items={c.projects.items} t={t} />
        </div>
      </section>
      <Recognition data={c.recognition} t={t} />
      <ContactBand intro={c.contactIntro} contact={c.contact} t={t} />
    </>
  );
}
