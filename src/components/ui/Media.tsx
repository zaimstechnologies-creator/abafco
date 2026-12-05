"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Img } from "@/content/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * An AI-generated photo, always labelled as illustrative.
 * `reveal` lifts a curtain on scroll; `parallax` drifts the image while scrolling.
 * Only transform and opacity are animated.
 */
export function Media({
  img,
  label,
  sizes = "100vw",
  priority = false,
  reveal = true,
  parallax = false,
  className = "",
  imgClassName = "",
}: {
  img: Img;
  label: string;
  sizes?: string;
  priority?: boolean;
  reveal?: boolean;
  parallax?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const image = el.querySelector("[data-media-img]");
        const curtain = el.querySelector("[data-media-curtain]");
        if (reveal && curtain) {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
            .fromTo(curtain, { scaleY: 1 }, { scaleY: 0, duration: 1.1, ease: "expo.inOut" })
            .from(image, { scale: 1.18, duration: 1.6, ease: "expo.out" }, "<0.15");
        }
        if (parallax) {
          gsap.fromTo(
            image,
            { yPercent: -6 },
            { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <figure ref={root} className={`relative overflow-hidden bg-night-2 ${className}`}>
      <div data-media-img className={`absolute ${parallax ? "-inset-y-[8%] inset-x-0" : "inset-0"}`}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      </div>
      {reveal && <div data-media-curtain aria-hidden className="absolute inset-0 origin-top scale-y-0 bg-night" />}
      <figcaption className="label absolute bottom-3 start-3 rounded-sm bg-night/60 px-2 py-1 !text-[0.625rem] text-paper/80 backdrop-blur-sm">
        {label}
      </figcaption>
    </figure>
  );
}
