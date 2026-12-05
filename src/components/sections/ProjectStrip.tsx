"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Project } from "@/content/types";
import { isPending } from "@/content/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Project cards. On wide screens with motion allowed, the section pins and the
 * cards scroll horizontally (reversed for RTL). Otherwise a native swipeable row.
 */
export function ProjectStrip({
  items,
  href,
  labels,
}: {
  items: Project[];
  href: string;
  labels: { client: string; status: string; illustrative: string; pendingLabel: string };
}) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const rtl = document.documentElement.dir === "rtl";
        const distance = () => track.current!.scrollWidth - stage.current!.clientWidth;
        gsap.to(track.current, {
          x: () => (rtl ? distance() : -distance()),
          ease: "none",
          scrollTrigger: {
            // pin the inner stage, not the React root (GSAP wraps the pinned node in a spacer)
            trigger: stage.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
    <div ref={stage} className="overflow-hidden lg:flex lg:h-[100svh] lg:items-center">
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-12 lg:pb-0"
      >
        {items.map((p, i) => (
          <Link
            key={p.id}
            href={`${href}#${p.id}`}
            className="group relative block w-[85vw] shrink-0 snap-start sm:w-[60vw] lg:w-[42vw]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-night-2">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 1024px) 42vw, 85vw"
                className="object-cover transition-transform duration-1000 ease-out-soft group-hover:scale-105"
              />
              <span className="label absolute bottom-3 start-3 rounded-sm bg-night/60 px-2 py-1 !text-[0.625rem] text-paper/80">
                {labels.illustrative}
              </span>
              <span className="label absolute end-3 top-3 rounded-sm bg-paper px-2 py-1 text-night">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="label mt-5 text-gold">{p.segment}</p>
            <h3 className="display mt-3 text-2xl text-paper sm:text-3xl">{p.title}</h3>
            <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-sm text-paper/60">
              <div className="flex gap-2">
                <dt>{labels.client}:</dt>
                <dd className="text-paper/90">{p.client}</dd>
              </div>
              <div className="flex gap-2">
                <dt>{labels.status}:</dt>
                <dd className="text-paper/90">{isPending(p.status) ? labels.pendingLabel : p.status}</dd>
              </div>
            </dl>
          </Link>
        ))}
      </div>
    </div>
    </div>
  );
}
