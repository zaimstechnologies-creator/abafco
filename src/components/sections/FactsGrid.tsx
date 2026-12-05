import type { Figure } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Reveal } from "@/components/motion/Reveal";

/** Key facts or figures. Unconfirmed values render as pending placeholders, never as numbers. */
export function FactsGrid({ items, pendingLabel, tone = "light" }: { items: Figure[]; pendingLabel: string; tone?: "light" | "dark" }) {
  const line = tone === "dark" ? "border-paper/15" : "border-ink/15";
  const muted = tone === "dark" ? "text-paper/60" : "text-ink/60";
  return (
    <Reveal className={`grid border-t ${line} sm:grid-cols-2 lg:grid-cols-4`}>
      {items.map((f, i) => (
        <div key={i} data-reveal className={`border-b ${line} py-8 sm:pe-8 lg:border-b-0 lg:[&:not(:first-child)]:border-s lg:[&:not(:first-child)]:ps-8`}>
          <p className={`label ${muted}`}>{f.label}</p>
          <p className="display mt-4 text-3xl">
            <Txt value={f.value} pendingLabel={pendingLabel} />
          </p>
        </div>
      ))}
    </Reveal>
  );
}
