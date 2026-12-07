"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type { Img } from "@/content/types";
import { Arrow } from "./ui";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE = "expo.out";

type Props = {
  over: string;
  title: string;
  lead: string;
  image: Img;
  primary: { href: string; label: string };
  second: { href: string; label: string };
  services: { href: string; title: string; note: string; image: Img }[];
};

/** Iraq home hero: full-bleed aerial photo, headline, two buttons and four featured services. */
export function IqHero({ over, title, lead, image, primary, second, services }: Props) {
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
          .fromTo(el.querySelector(".iq-bg img"), { scale: 1.25 }, { scale: 1, duration: 2.6 }, 0)
          .fromTo(el.querySelector(".t-over"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
          .to(split.lines, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.3)
          .fromTo(el.querySelectorAll(".t-lead, .ctas"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 0.7)
          .set(el.querySelector(".svc-row"), { autoAlpha: 1 }, 0.9)
          .from(el.querySelectorAll(".svc"), { autoAlpha: 0, y: 40, duration: 1, stagger: 0.08, clearProps: "transform,translate,rotate,scale" }, 0.9);
        ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => tl.play() });
        const scrollOut = { trigger: el, start: "top top", end: "bottom top", scrub: true };
        gsap.to(el.querySelector(".iq-bg"), { yPercent: 14, ease: "none", scrollTrigger: scrollOut });
        gsap.to(el.querySelector(".inner"), { y: -80, ease: "none", scrollTrigger: scrollOut });
        gsap.fromTo(
          el.querySelector(".inner"),
          { autoAlpha: 1 },
          { autoAlpha: 0.15, ease: "none", immediateRender: false, scrollTrigger: { trigger: el, start: "30% top", end: "bottom top", scrub: true } },
        );
      });
      document.fonts.ready.then(() => alive && intro());
      return () => {
        alive = false;
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-iraq on-dark" data-hero="iq">
      <div className="iq-bg">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" priority />
      </div>
      <div className="wrap inner">
        <span className="t-over" data-h="">
          {over}
        </span>
        <h1 className="t-display" data-h="">
          {title}
        </h1>
        <p className="t-lead" data-h="">
          {lead}
        </p>
        <div className="ctas" data-h="">
          <Link className="btn btn-accent" href={primary.href}>
            {primary.label}
            <Arrow />
          </Link>
          <Link className="btn btn-ghost-light" href={second.href}>
            {second.label}
          </Link>
        </div>
        <div className="svc-row" data-h="">
          {services.map((s) => (
            <Link className="svc" href={s.href} key={s.href}>
              <Image src={s.image.src} alt="" width={112} height={112} sizes="56px" />
              <div>
                <b>{s.title}</b>
                <span>{s.note}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
