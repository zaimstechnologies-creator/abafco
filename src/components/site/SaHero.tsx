"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type { Img, KImg } from "@/content/types";
import { Arrow } from "./ui";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE = "expo.out";

type Props = {
  over: string;
  title: string;
  lead: string;
  quote: { href: string; label: string };
  second: { href: string; label: string };
  slides: { title: string; body: string; image: Img | KImg; href: string }[];
  clientsLabel: string;
  clients: string[];
  labels: { pause: string; play: string; tablist: string };
};

export function SaHero({ over, title, lead, quote, second, slides }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = root.current!;
      let alive = true;
      const intro = contextSafe!(() => {
        const h1 = el.querySelector("h1")!;
        const split = SplitText.create(h1, { type: "lines", mask: "lines" });
        gsap.set(h1, { autoAlpha: 1 });
        gsap.set(split.lines, { yPercent: 110 });
        const tl = gsap
          .timeline({ paused: true, defaults: { ease: EASE } })
          .fromTo(el.querySelector(".sa-bg img"), { scale: 1.18 }, { scale: 1, duration: 2.6 }, 0)
          .fromTo(el.querySelector(".t-over"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
          .to(split.lines, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.3)
          .fromTo(el.querySelectorAll(".sa-lead, .sa-actions"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 0.7)
          .set(el.querySelector(".sa-route"), { autoAlpha: 1 }, 0.9)
          .from(el.querySelectorAll(".sa-route-card"), { autoAlpha: 0, y: 40, duration: 1, stagger: 0.08, clearProps: "transform,translate,rotate,scale" }, 0.9);
        ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => tl.play() });
        const scrollOut = { trigger: el, start: "top top", end: "bottom top", scrub: true };
        gsap.to(el.querySelector(".sa-bg"), { yPercent: 12, ease: "none", scrollTrigger: scrollOut });
        gsap.to(el.querySelector(".sa-inner"), { y: -60, ease: "none", scrollTrigger: scrollOut });
      });
      document.fonts.ready.then(() => alive && intro());
      return () => {
        alive = false;
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-sa on-dark" data-hero="sa">
      <div className="sa-bg">
        <Image src={slides[0].image.src} alt={slides[0].image.alt} fill sizes="100vw" priority quality={88} />
      </div>
      <div className="wrap sa-inner">
        <div className="sa-copy">
          <span className="t-over" data-h="">
            {over}
          </span>
          <h1 className="t-display" data-h="">
            {title}
          </h1>
          <p className="t-lead sa-lead" data-h="">
            {lead}
          </p>
          <div className="sa-actions" data-h="">
            <Link className="btn btn-accent" href={quote.href}>
              {quote.label}
              <Arrow />
            </Link>
            <Link className="btn btn-ghost-light" href={second.href}>
              {second.label}
            </Link>
          </div>
        </div>
        <nav className="sa-route" aria-label={title}>
          {slides.map((slide, index) => (
            <Link className="sa-route-card" href={slide.href} key={slide.title}>
              <span className="sa-route-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="sa-route-image">
                <Image src={slide.image.src} alt="" width={112} height={112} sizes="56px" />
              </div>
              <div className="sa-route-copy">
                <b>{slide.title}</b>
                <span>{slide.body}</span>
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
