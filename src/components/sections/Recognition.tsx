import Image from "next/image";
import type { KsaContent, Shared } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";

/**
 * The one confirmed certificate (SK E&C), shown as a document, beside clearly
 * marked empty frames for certificates still to be confirmed. No fake documents.
 */
export function Recognition({ data, t }: { data: KsaContent["recognition"]; t: Shared }) {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="container-site">
        <SectionHead intro={data.intro} pendingLabel={t.pendingLabel} />
        <Reveal className="mt-14 grid gap-6 md:grid-cols-3">
          <figure data-reveal className="md:col-span-1">
            <div className="relative aspect-[10/7] overflow-hidden border border-line bg-white shadow-xl shadow-night/10">
              <Image src={data.certificate.image.src} alt={data.certificate.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-sm text-ink/70">{data.certificate.caption}</figcaption>
          </figure>
          {data.pendingSlots.map((slot, i) => (
            <div key={i} data-reveal>
              <div className="grid aspect-[10/7] place-items-center border border-dashed border-ink/25 p-6 text-center">
                <div>
                  <p className="label text-ink/50">{t.pendingLabel}</p>
                  <p className="mt-2 text-sm text-ink/60">{slot}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
