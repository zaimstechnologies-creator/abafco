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
        all(".pg-ahero-img img").forEach((img) => {
          gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
        });

        /* ---------- Scroll-linked concepts ---------- */
        const scrub = (trigger: Element, start = "top top", end = "bottom top") => ({ trigger, start, end, scrub: true });

        // Reading progress: a gold line across the top fills as the page scrolls
        all(".scroll-progress").forEach((bar) => {
          gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
        });

        // Inner heroes: the text drifts up slower than the page and fades as you leave
        all(".ks-hero-text, .ks-whero-text, .ks-rhero-text, .ph-services .wrap, .ph-projects .wrap, .pg-ahero-in, .pg-shero-text, .pg-rhero-text, .pg-cthero-text").forEach((el) => {
          const hero = el.closest("section") ?? el;
          gsap.to(el, { yPercent: -12, autoAlpha: 0.15, ease: "none", scrollTrigger: scrub(hero, "top top", "bottom 20%") });
        });

        // About: photo card and its gold frame part ways as you scroll
        all(".ks-hero-img").forEach((el) => {
          const hero = el.closest("section")!;
          gsap.fromTo(el, { y: 0, "--frame": "0rem" }, { y: -60, "--frame": "1.5rem", ease: "none", scrollTrigger: scrub(hero) });
        });

        // Clients: the bento cards arrive one after another, then the sectors line by line
        all(".ks-bento").forEach((el) => {
          gsap.from(el.children, { autoAlpha: 0, y: 28, duration: 0.9, ease: EASE, stagger: 0.12, delay: 0.15, clearProps: CLEAR });
          gsap.from(el.querySelectorAll(".ks-bento-sectors li"), { autoAlpha: 0, x: rtl ? -24 : 24, duration: 0.8, ease: EASE, stagger: 0.07, delay: 0.6, clearProps: CLEAR });
        });

        // Compliance: rows arrive in order and each number decodes digit by digit
        all(".ks-record").forEach((card) => {
          const rows = card.querySelectorAll("dl > div");
          gsap.from(rows, { autoAlpha: 0, y: 14, duration: 0.7, ease: EASE, stagger: 0.09, delay: 0.4, clearProps: CLEAR });
          card.querySelectorAll<HTMLElement>("dd").forEach((dd, k) => {
            // Keep the real value on the element: a second run (revisit, dev re-mount) must not read a half-decoded one
            const final = (dd.dataset.v ??= dd.textContent ?? "");
            dd.textContent = final;
            const state = { p: 0 };
            gsap.to(state, {
              p: 1,
              duration: 1.1,
              delay: 0.5 + k * 0.09,
              ease: "power2.out",
              onUpdate: () => {
                const fixed = Math.floor(state.p * final.length);
                dd.textContent = final.slice(0, fixed) + final.slice(fixed).replace(/[0-9A-Z]/g, () => String(Math.floor(Math.random() * 10)));
              },
              onComplete: () => void (dd.textContent = final),
            });
          });
        });

        // Contact: the banner photo drifts slower than the card that overlaps it
        all(".ks-kohero-img img").forEach((el) => {
          gsap.fromTo(el, { yPercent: 0, scale: 1.08 }, { yPercent: 12, scale: 1.08, ease: "none", scrollTrigger: scrub(el.closest("section")!, "top top", "bottom top") });
        });

        // Process steps: the joining line draws itself as you scroll through
        all(".ks-flow").forEach((el) => {
          gsap.fromTo(el, { "--flow": 0 }, { "--flow": 1, ease: "none", scrollTrigger: scrub(el, "top 85%", "bottom 55%") });
        });

        // Iraq reach: the dashed route draws down through the country pins
        all(".pg-route").forEach((el) => {
          gsap.fromTo(el, { "--route": 0 }, { "--route": 1, duration: 1.4, ease: "expo.inOut", delay: 0.4 });
        });

        // Operations gallery: photos move at different speeds
        all(".ks-gallery figure img").forEach((img, k) => {
          const d = [6, 10, 4, 8, 12][k % 5];
          gsap.fromTo(img, { yPercent: -d / 2, scale: 1.15 }, { yPercent: d / 2, scale: 1.15, ease: "none", scrollTrigger: scrub(img.closest("figure")!, "top bottom", "bottom top") });
        });

        // Photo bands: the picture moves slower than the page
        all(".ks-banner-img img").forEach((img) => {
          gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: "none", scrollTrigger: scrub(img.closest("section")!, "top bottom", "bottom top") });
        });

        // Plain-number figures count up when they arrive (text like "SAR 7,000,000" or "24/7" is left as written)
        all(".ks-stats dd, .pg-stats dd").forEach((dd) => {
          const m = (dd.dataset.v ??= dd.textContent ?? "").match(/^(\D{0,4})(\d{1,3}(?:,\d{3})*|\d+)(\+?%?)$/);
          if (!m) return;
          const target = Number(m[2].replace(/,/g, ""));
          const state = { v: 0 };
          dd.textContent = m[1] + "0" + m[3];
          gsap.to(state, {
            v: target,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: dd, start: "top 90%", once: true },
            onUpdate: () => void (dd.textContent = m[1] + Math.round(state.v).toLocaleString("en-US") + m[3]),
            onComplete: () => void (dd.textContent = dd.dataset.v!),
          });
        });

        // Story: the sticky index lights the panel on screen; a gold line fills down the index
        all(".story").forEach((el) => {
          const marks = el.querySelectorAll(".story-nav li");
          const panels = el.querySelectorAll(".story-panel");
          panels.forEach((p, k) =>
            ScrollTrigger.create({
              trigger: p,
              start: "top 55%",
              end: "bottom 55%",
              onToggle: (s) => s.isActive && marks.forEach((m, j) => m.classList.toggle("on", j === k)),
            }),
          );
          gsap.fromTo(el.querySelector(".story-prog"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub(el.querySelector(".story-panels")!, "top 55%", "bottom 55%") });
          el.querySelectorAll(".story-t").forEach((t) =>
            gsap.from(t.children, { y: 24, autoAlpha: 0, duration: 1, ease: EASE, stagger: 0.07, scrollTrigger: { trigger: t, start: "top 88%", once: true }, clearProps: CLEAR }),
          );
        });

        // Figures band: widens from an inset panel to the full page
        all(".ks-band").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(0% 4% 0% 4% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: scrub(el, "top 95%", "top 40%") });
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

  return <div className="scroll-progress" aria-hidden="true" />;
}
