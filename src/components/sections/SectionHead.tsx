import type { Intro } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { SplitLines } from "@/components/motion/SplitLines";
import { Reveal } from "@/components/motion/Reveal";

/** Kicker, headline and optional lead paragraph. `tone` picks colours for light or dark sections. */
export function SectionHead({
  intro,
  pendingLabel,
  tone = "light",
  as: Tag = "h2",
  className = "",
}: {
  intro: Intro;
  pendingLabel: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}) {
  const muted = tone === "dark" ? "text-paper/70" : "text-ink/70";
  const kicker = tone === "dark" ? "text-gold" : "text-navy";
  return (
    <div className={`max-w-4xl ${className}`}>
      <Reveal>
        <p data-reveal className={`label ${kicker}`}>
          <span aria-hidden className="me-3 inline-block h-px w-8 bg-current align-middle" />
          {intro.kicker}
        </p>
      </Reveal>
      <SplitLines className="mt-5">
        <Tag className={`display ${Tag === "h1" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}>
          {intro.title}
        </Tag>
      </SplitLines>
      {intro.body && (
        <Reveal>
          <p data-reveal className={`mt-6 max-w-2xl text-lg ${muted}`}>
            <Txt value={intro.body} pendingLabel={pendingLabel} />
          </p>
        </Reveal>
      )}
    </div>
  );
}
