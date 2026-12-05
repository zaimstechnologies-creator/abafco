import { Plus } from "lucide-react";
import type { Service, Shared } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Reveal } from "@/components/motion/Reveal";

/** The 14 additional service lines as an accessible accordion (native <details>). */
export function CapabilityList({ items, t }: { items: Service[]; t: Shared }) {
  return (
    <Reveal className="border-t border-ink/15" stagger={0.04}>
      {items.map((s, i) => (
        <details key={s.id} id={s.id} data-reveal className="group scroll-mt-28 border-b border-ink/15">
          <summary className="grid min-h-20 cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[9rem_1fr_auto] [&::-webkit-details-marker]:hidden">
            <span className="label text-ink/50 group-open:text-navy">
              <span className="hidden sm:inline">{t.serviceLine} </span>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="display block text-2xl sm:text-3xl">{s.title}</span>
              <span className="mt-1 block text-sm text-ink/60">
                <Txt value={s.summary} pendingLabel={t.pendingLabel} />
              </span>
            </span>
            <span className="grid size-11 place-items-center rounded-full border border-ink/20 transition-transform duration-300 group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-paper">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <div className="grid gap-8 pb-10 sm:ps-[calc(9rem+1rem)] md:grid-cols-2">
            {s.scope && (
              <div>
                <h3 className="label text-ink/60">{t.scope}</h3>
                <ul className="mt-3 space-y-2">
                  {s.scope.map((x, j) => (
                    <li key={j} className="flex gap-3 text-ink/80">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-gold" />
                      <Txt value={x} pendingLabel={t.pendingLabel} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {s.applications && (
              <div>
                <h3 className="label text-ink/60">{t.applications}</h3>
                <ul className="mt-3 space-y-2">
                  {s.applications.map((x, j) => (
                    <li key={j} className="flex gap-3 text-ink/80">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-navy" />
                      <Txt value={x} pendingLabel={t.pendingLabel} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {s.note && <p className="text-sm text-ink/60 md:col-span-2">{s.note}</p>}
          </div>
        </details>
      ))}
    </Reveal>
  );
}
