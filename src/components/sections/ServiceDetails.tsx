import type { Service, Shared } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";

/** Full service entries, image and text alternating sides. Each has an id for deep links. */
export function ServiceDetails({ items, t }: { items: Service[]; t: Shared }) {
  return (
    <div className="space-y-24 sm:space-y-32">
      {items.map((s, i) => (
        <article key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {s.image && (
            <Media
              img={s.image}
              label={t.illustrative}
              sizes="(min-width: 1024px) 55vw, 100vw"
              parallax
              className={`aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
            />
          )}
          <Reveal className={s.image ? "lg:col-span-5" : "lg:col-span-8"}>
            <p data-reveal className="label text-navy">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h2 data-reveal className="display mt-4 text-3xl sm:text-4xl">
              {s.title}
            </h2>
            <p data-reveal className="mt-5 text-lg text-ink/75">
              <Txt value={s.summary} pendingLabel={t.pendingLabel} />
            </p>
            {s.scope && (
              <ul data-reveal className="mt-6 space-y-2 border-t border-ink/15 pt-6">
                {s.scope.map((item, j) => (
                  <li key={j} className="flex gap-3 text-ink/80">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-gold" />
                    <Txt value={item} pendingLabel={t.pendingLabel} />
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </article>
      ))}
    </div>
  );
}
