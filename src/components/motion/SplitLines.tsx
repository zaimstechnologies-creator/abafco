"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Masked line-by-line rise for a heading. Splits by lines only, so Arabic
 * letter shaping is never broken. Wrap a single heading element.
 */
export function SplitLines({
  children,
  className = "",
  delay = 0,
  onScroll = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** false = play immediately (for heroes) */
  onScroll?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const target = root.current!.firstElementChild;
        if (!target) return;
        const split = SplitText.create(target, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              delay,
              ...(onScroll ? { scrollTrigger: { trigger: target, start: "top 90%", once: true } } : {}),
            }),
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
