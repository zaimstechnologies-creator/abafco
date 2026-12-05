import type { Service, Shared } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Reveal } from "@/components/motion/Reveal";

/** Empty, clearly marked service slots for a region whose services are not confirmed yet. */
export function PendingServices({ items, t }: { items: Service[]; t: Shared }) {
  return (
    <Reveal className="grid gap-6 md:grid-cols-3">
      {items.map((s) => (
        <div key={s.id} id={s.id} data-reveal className="flex min-h-64 flex-col justify-between border border-dashed border-ink/25 bg-paper p-8">
          <p className="label text-steel">{s.title}</p>
          <p className="text-ink/70">
            <Txt value={s.summary} pendingLabel={t.pendingLabel} />
          </p>
        </div>
      ))}
    </Reveal>
  );
}
