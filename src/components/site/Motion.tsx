"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE = "expo.out";
const CLEAR = "transform,translate,rotate,scale";

/**
 * Scroll animations for every section of the regional sites (not the two home heroes,
 * which animate themselves). Elements opt in with data-fx; their hidden start state
 * comes from site.css and applies only when scripts run and motion is allowed.
 * Rendered at the end of each page (not in the layout) so it runs after the page has
 * hydrated; it reverts its animations when the page unmounts.
 */
export function Motion() {
  useGSAP(
    (_ctx, contextSafe) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rtl = document.documentElement.dir === "rtl";
      const inHero = (el: Element) => !!el.closest("[data-hero]");
      // Only the page on screen: Next keeps previously visited pages mounted but hidden
      const all = <T extends Element = HTMLElement>(sel: string) =>
        gsap.utils.toArray<T>(document.querySelectorAll(`.site ${sel}`)).filter((el) => el.checkVisibility());

      const run = contextSafe!(() => {
        // Overlines: the label slides in
        all(".t-over")
          .filter((el) => !inHero(el))
          .forEach((el) => {
            gsap.fromTo(
              el,
              { autoAlpha: 0, x: rtl ? 16 : -16 },
              { autoAlpha: 1, x: 0, duration: 1, ease: EASE, scrollTrigger: { trigger: el, start: "top 90%", once: true } },
            );
          });

        // Headings: lines rise out of a mask
        all(".t-h1, .t-h2")
          .filter((el) => !inHero(el))
          .forEach((el) => {
            gsap.set(el, { autoAlpha: 1 });
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1.1,
                  ease: EASE,
                  stagger: 0.08,
                  scrollTrigger: { trigger: el, start: "top 88%", once: true },
                }),
            });
          });

        // Photos that open upward, then drift slower than the page
        all('[data-fx="img"]').forEach((el) => {
          const img = el.querySelector("img");
          gsap.set(el, { autoAlpha: 1 });
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
            .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" })
            .fromTo(img, { scale: 1.3 }, { scale: 1.08, duration: 2, ease: EASE }, 0.1);
          gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // Groups: children come in one after another
        all('[data-fx="kids"]').forEach((el) => {
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(el.children, {
            autoAlpha: 0,
            y: 26,
            duration: 0.9,
            ease: EASE,
            stagger: 0.07,
            clearProps: CLEAR,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        // Service cards: rise in batches, photo settles inside
        const cards = all(".card[data-fx]");
        if (cards.length) gsap.set(cards, { autoAlpha: 0, y: 60 });
        if (cards.length) ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.1, overwrite: true, clearProps: CLEAR });
            const imgs = batch.map((c) => c.querySelector(".img img")).filter(Boolean);
            if (imgs.length) gsap.fromTo(imgs, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: EASE, stagger: 0.1, clearProps: CLEAR });
          },
        });

        // Project cards: open from the bottom, photo moves slower than the page
        all(".project[data-fx]").forEach((el, k) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(18% 0% 0% 0% round 16px)", y: 40, autoAlpha: 0 },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              y: 0,
              autoAlpha: 1,
              duration: 1.3,
              delay: (k % 2) * 0.12,
              ease: EASE,
              clearProps: CLEAR,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
          gsap.fromTo(el.querySelector("img"), { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // Certificate: settles flat as it arrives
        all(".cert figure[data-fx]").forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 70, rotate: rtl ? -3 : 3 },
            { autoAlpha: 1, y: 0, rotate: 0, duration: 1.4, ease: EASE, scrollTrigger: { trigger: el, start: "top 88%", once: true } },
          );
        });

        // Quote banner: grows into place; the logo watermark drifts with the scroll
        all(".cta[data-fx]").forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.94, y: 40 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 1.3, ease: EASE, scrollTrigger: { trigger: el, start: "top 88%", once: true } },
          );
          gsap.from(el.querySelectorAll(".actions .btn"), {
            autoAlpha: 0,
            x: rtl ? -20 : 20,
            duration: 0.9,
            ease: EASE,
            stagger: 0.08,
            clearProps: CLEAR,
            scrollTrigger: { trigger: el, start: "top 75%", once: true },
          });
          gsap.fromTo(
            el.querySelector(".cta-logo"),
            { scale: 0.9, yPercent: 12 },
            { scale: 1.05, yPercent: -12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // Wide photos in inner heroes: settle as you scroll past
        all(".ph-about .wide img").forEach((img) => {
          gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // Everything else marked data-fx: fade and lift, in batches
        const rest = all("[data-fx]").filter(
          (el) => !el.dataset.fx && !inHero(el) && !el.matches(".card, .project, .cta, .cert figure, .t-h1, .t-h2, .t-over"),
        );
        if (rest.length) gsap.set(rest, { autoAlpha: 0, y: 32 });
        if (rest.length) ScrollTrigger.batch(rest, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, stagger: 0.08, overwrite: true, clearProps: CLEAR }),
        });

        ScrollTrigger.refresh();
      });

      // SplitText needs the final fonts to measure lines
      let alive = true;
      document.fonts.ready.then(() => alive && run());
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => {
        alive = false;
        window.removeEventListener("load", refresh);
      };
    },
    { dependencies: [] },
  );

  return null;
}
