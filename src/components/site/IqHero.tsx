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
  figures: { value: string; label: string }[];
  labels: { previous: string; next: string; of: string };
};

/** Iraq home hero: photo under an even navy overlay, headline and figures, and a stacked deck of service photos that turns on its own. */
export function IqHero({ over, title, lead, image, primary, second, services, figures, labels }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current!;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const D = reduce ? 0 : 1;
      const out = getComputedStyle(el).direction === "rtl" ? 110 : -110;
      const tilt = out < 0 ? -8 : 8;
      const cards = gsap.utils.toArray<HTMLElement>(".iq-card", el);
      const num = el.querySelector<HTMLElement>(".iq-num")!;
      const bar = el.querySelector<HTMLElement>(".iq-bar")!;
      const order = cards.map((_, k) => k);
      let busy = false;
      let timer: gsap.core.Tween | undefined;
      let alive = true;

      // stack pose for position k (0 is the front card)
      const pose = (k: number) => ({ y: -k * 26, scale: 1 - k * 0.06, autoAlpha: k < 3 ? 1 : 0, zIndex: 10 - k, xPercent: 0, rotation: 0 });
      const label = () => {
        num.textContent = `${order[0] + 1} ${labels.of} ${cards.length}`;
        cards.forEach((c, k) => (c.inert = k !== order[0]));
      };
      order.forEach((c, k) => gsap.set(cards[c], pose(k)));

      const run = () => {
        timer?.kill();
        gsap.set(bar, { scaleX: 0 });
        if (reduce) return;
        timer = gsap.to(bar, { scaleX: 1, duration: 5, ease: "none", onComplete: next, paused: held });
      };
      const next = contextSafe!(() => {
        if (busy) return;
        busy = true;
        const front = cards[order[0]];
        order.push(order.shift()!);
        gsap.set(front, { zIndex: 20 });
        gsap.to(front, {
          xPercent: out,
          rotation: tilt,
          autoAlpha: 0,
          duration: 0.7 * D,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(front, pose(cards.length - 1));
            busy = false;
          },
        });
        order.slice(0, -1).forEach((c, k) => gsap.to(cards[c], { ...pose(k), duration: 0.9 * D, delay: 0.15 * D, ease: EASE }));
        label();
        run();
      });
      const prev = contextSafe!(() => {
        if (busy) return;
        busy = true;
        order.unshift(order.pop()!);
        const back = cards[order[0]];
        gsap.set(back, { zIndex: 20, xPercent: out, rotation: tilt, autoAlpha: 0, y: 0, scale: 1 });
        gsap.to(back, {
          xPercent: 0,
          rotation: 0,
          autoAlpha: 1,
          duration: 0.8 * D,
          ease: EASE,
          onComplete: () => {
            gsap.set(back, { zIndex: 10 });
            busy = false;
          },
        });
        order.slice(1).forEach((c, k) => gsap.to(cards[c], { ...pose(k + 1), duration: 0.9 * D, ease: EASE }));
        label();
        run();
      });

      const btnPrev = el.querySelector<HTMLButtonElement>(".iq-prev")!;
      const btnNext = el.querySelector<HTMLButtonElement>(".iq-next")!;
      btnPrev.addEventListener("click", prev);
      btnNext.addEventListener("click", next);
      label();

      // the deck holds still while the pointer or keyboard focus is on it
      const deck = el.querySelector<HTMLElement>(".iq-deck")!;
      let held = false;
      const hold = () => ((held = true), timer?.pause());
      const release = () => {
        if (deck.matches(":hover") || deck.contains(document.activeElement)) return;
        held = false;
        timer?.resume();
      };
      deck.addEventListener("pointerenter", hold);
      deck.addEventListener("pointerleave", release);
      deck.addEventListener("focusin", hold);
      const blur = () => setTimeout(release);
      deck.addEventListener("focusout", blur);
      const off = () => {
        btnPrev.removeEventListener("click", prev);
        btnNext.removeEventListener("click", next);
        deck.removeEventListener("pointerenter", hold);
        deck.removeEventListener("pointerleave", release);
        deck.removeEventListener("focusin", hold);
        deck.removeEventListener("focusout", blur);
      };

      // the deck only turns while the hero is on screen
      ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => timer?.paused(!s.isActive || held) });

      if (reduce) return off;

      const intro = contextSafe!(() => {
        const h1 = el.querySelector("h1")!;
        const split = SplitText.create(h1, { type: "lines", mask: "lines" });
        gsap.set(h1, { autoAlpha: 1 });
        gsap.set(split.lines, { yPercent: 110 });
        const dealt = [...order].reverse().map((c) => cards[c]);
        gsap
          .timeline({ defaults: { ease: EASE }, onComplete: () => alive && run() })
          .fromTo(el.querySelector(".iq-bg img"), { scale: 1.18, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2.4 }, 0)
          .fromTo(el.querySelector(".iq-badge"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.1)
          .to(split.lines, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.25)
          .fromTo(el.querySelectorAll(".iq-copy .hi"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.5)
          .set(el.querySelector(".iq-cards"), { autoAlpha: 1 }, 0.3)
          .from(dealt, { yPercent: 40, autoAlpha: 0, rotation: out < 0 ? 6 : -6, duration: 1.4, stagger: 0.12, immediateRender: true }, 0.3)
          .fromTo(el.querySelector(".iq-ui"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 1.1);

        // leaving the hero: the photo drifts, the deck rises faster than the text
        const leave = { trigger: el, start: "top top", end: "bottom top", scrub: true };
        gsap.to(el.querySelector(".iq-bg"), { yPercent: 10, ease: "none", scrollTrigger: leave });
        gsap.to(el.querySelector(".iq-deck"), { y: -90, ease: "none", scrollTrigger: leave });
        gsap.fromTo(el.querySelector(".iq-copy"), { y: 0, autoAlpha: 1 }, { y: -30, autoAlpha: 0.3, ease: "none", immediateRender: false, scrollTrigger: leave });
      });
      document.fonts.ready.then(() => alive && intro());
      return () => {
        alive = false;
        off();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-iq" data-hero="iq">
      <div className="iq-bg" aria-hidden="true">
        <Image src={image.src} alt="" fill sizes="100vw" priority />
      </div>
      <div className="wrap iq-grid">
        <div className="iq-copy">
          <span className="iq-badge" data-h="">
            <i />
            {over}
          </span>
          <h1 data-h="">{title}</h1>
          <p className="iq-lead hi" data-h="">
            {lead}
          </p>
          <div className="iq-ctas hi" data-h="">
            <Link className="btn btn-accent" href={primary.href}>
              {primary.label}
              <Arrow />
            </Link>
            <Link className="btn btn-ghost-light" href={second.href}>
              {second.label}
            </Link>
          </div>
          <dl className="iq-figs hi" data-h="">
            {figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="iq-deck">
          <div className="iq-cards" data-h="">
            {services.map((s, k) => (
              <Link className="iq-card" href={s.href} key={s.href} style={{ zIndex: 10 - k }} inert={k > 0}>
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 900px) 100vw, 560px" priority={k === 0} />
                <span className="iq-cap">
                  <b>{s.title}</b>
                  <span>{s.note}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="iq-ui" data-h="">
            <button type="button" className="iq-prev" aria-label={labels.previous}>
              <Arrow />
            </button>
            <button type="button" className="iq-next" aria-label={labels.next}>
              <Arrow />
            </button>
            <span className="iq-num" aria-live="polite">
              1 {labels.of} {services.length}
            </span>
            <span className="iq-pg" aria-hidden="true">
              <u className="iq-bar" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
