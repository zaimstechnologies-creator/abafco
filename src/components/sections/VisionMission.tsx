import type { IraqContent } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";

/** Vision, mission and the five core values (Iraq). */
export function VisionMission({ about }: { about: IraqContent["about"] }) {
  const labels = about.labels;
  return (
    <div>
      <div className="grid gap-px bg-paper/15 md:grid-cols-2">
        {[
          [labels.vision, about.vision],
          [labels.mission, about.mission],
        ].map(([k, v]) => (
          <div key={k} className="bg-night py-10 md:px-10 md:first:ps-0">
            <p className="label text-gold">{k}</p>
            <SplitLines className="mt-5">
              <p className="display text-3xl sm:text-4xl">{v}</p>
            </SplitLines>
          </div>
        ))}
      </div>
      <p className="label mt-20 text-paper/50">{labels.values}</p>
      <Reveal className="mt-6 flex flex-wrap gap-3" stagger={0.06}>
        {about.values.map((v, i) => (
          <span key={v} data-reveal className="inline-flex min-h-14 items-center gap-4 rounded-full border border-paper/20 px-6 text-lg">
            <span className="label text-gold">{String(i + 1).padStart(2, "0")}</span>
            {v}
          </span>
        ))}
      </Reveal>
    </div>
  );
}
