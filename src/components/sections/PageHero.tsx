import type { Img, Intro } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { SectionHead } from "./SectionHead";

/** Dark opening band for inner pages; optional full-width image below the heading. */
export function PageHero({
  intro,
  pendingLabel,
  image,
  illustrative,
}: {
  intro: Intro;
  pendingLabel: string;
  image?: Img;
  illustrative: string;
}) {
  return (
    <section className="bg-night pt-36 text-paper sm:pt-44">
      <div className="container-site pb-16 sm:pb-20">
        <SectionHead intro={intro} pendingLabel={pendingLabel} tone="dark" as="h1" />
      </div>
      {image && (
        <div className="container-site pb-0">
          <Media img={image} label={illustrative} priority reveal={false} parallax className="aspect-[16/7] w-full" />
        </div>
      )}
    </section>
  );
}
