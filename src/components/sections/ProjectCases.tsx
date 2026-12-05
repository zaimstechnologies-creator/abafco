import type { Project, Shared } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";

/** Full project case studies for the Projects page. */
export function ProjectCases({ items, t }: { items: Project[]; t: Shared }) {
  return (
    <div className="divide-y divide-ink/15 border-t border-ink/15">
      {items.map((p, i) => (
        <article key={p.id} id={p.id} className="grid scroll-mt-28 gap-10 py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Media img={p.image} label={t.illustrative} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3]" />
          </div>
          <Reveal className="lg:col-span-7">
            <p data-reveal className="label text-navy">
              {String(i + 1).padStart(2, "0")} — {p.segment}
            </p>
            <h2 data-reveal className="display mt-4 text-3xl sm:text-4xl">
              {p.title}
            </h2>
            <dl data-reveal className="mt-6 grid gap-4 border-y border-ink/15 py-5 text-sm sm:grid-cols-3">
              <div>
                <dt className="label text-ink/50">{t.client}</dt>
                <dd className="mt-1 font-medium">{p.client}</dd>
              </div>
              <div>
                <dt className="label text-ink/50">{t.location}</dt>
                <dd className="mt-1">
                  <Txt value={p.location} pendingLabel={t.pendingLabel} />
                </dd>
              </div>
              <div>
                <dt className="label text-ink/50">{t.status}</dt>
                <dd className="mt-1">
                  <Txt value={p.status} pendingLabel={t.pendingLabel} />
                </dd>
              </div>
            </dl>
            <p data-reveal className="mt-6 text-lg text-ink/75">
              {p.summary}
            </p>
            <div data-reveal className="mt-8 grid gap-8 sm:grid-cols-2">
              {[p.listA, p.listB].map((list) => (
                <div key={list.title}>
                  <h3 className="label text-ink/60">{list.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {list.items.map((item) => (
                      <li key={item} className="flex gap-3 text-ink/80">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
