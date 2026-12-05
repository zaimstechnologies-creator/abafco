import type { IraqContent } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";

/** Countries as oversized type, with the source caveat underneath. */
export function ReachList({ reach }: { reach: IraqContent["reach"] }) {
  return (
    <div>
      <Reveal className="border-t border-paper/15" stagger={0.07}>
        {reach.countries.map((c, i) => (
          <p key={c} data-reveal className="flex items-baseline gap-6 border-b border-paper/15 py-5">
            <span className="label w-8 text-gold">{String(i + 1).padStart(2, "0")}</span>
            <span className="display text-4xl sm:text-6xl">{c}</span>
          </p>
        ))}
      </Reveal>
      <p className="mt-6 max-w-2xl text-sm text-paper/60">{reach.note}</p>
    </div>
  );
}
