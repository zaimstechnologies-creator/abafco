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
const DUR = 6;
const PAUSE_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>';
const PLAY_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>';

type Props = {
  over: string;
  title: string;
  lead: string;
  quote: { href: string; label: string };
  second: { href: string; label: string };
  slides: { title: string; body: string; image: Img | KImg }[];
  clientsLabel: string;
  clients: string[];
  labels: { pause: string; play: string; tablist: string };
};

/**
 * KSA home hero, "Panorama": the title sits over a photo stage that widens to full width
 * on scroll. Four service tabs rotate the photo every 6 s (pause on hover/focus or with
 * the button; arrow keys move between tabs). Tabs work without motion too.
 */
export function SaHero({ over, title, lead, quote, second, slides, clientsLabel, clients, labels }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current!;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rtl = document.documentElement.dir === "rtl";
      const tabs = gsap.utils.toArray<HTMLButtonElement>(el.querySelectorAll(".sa-tab"));
      const slideEls = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".sa-slide"));
      const bars = tabs.map((t) => t.querySelector(".sa-bar"));
      const cap = el.querySelector<HTMLElement>(".sa-caption")!;
      const pauseBtn = el.querySelector<HTMLButtonElement>(".sa-pause")!;
      const wrap = el.querySelector<HTMLElement>(".sa-stage-wrap")!;
      let i = 0;
      let timer: gsap.core.Tween | null = null;
      let paused = false;
      let held = false;
      let started = false;

      gsap.set(slideEls, { autoAlpha: 0 });
      gsap.set(slideEls[0], { autoAlpha: 1, zIndex: 1 });

      const run = contextSafe!(() => {
        timer?.kill();
        timer = null;
        gsap.set(bars, { scaleX: 0 });
        if (reduce || paused || held || !started) return;
        timer = gsap.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: "none", onComplete: () => show((i + 1) % slideEls.length) });
      });

      const show = contextSafe!((n: number, focus = false) => {
        if (n !== i) {
          const prev = slideEls[i];
          const next = slideEls[n];
          gsap.set(prev, { zIndex: 1 });
          if (reduce) {
            gsap.set(next, { autoAlpha: 1, zIndex: 2 });
            gsap.set(prev, { autoAlpha: 0 });
          } else {
            gsap.fromTo(
              next,
              { autoAlpha: 1, zIndex: 2, clipPath: rtl ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut", onComplete: () => gsap.set(prev, { autoAlpha: 0 }) },
            );
            gsap.fromTo(next.querySelector("img"), { scale: 1.18 }, { scale: 1, duration: 2.2, ease: EASE });
          }
          const tab = tabs[n];
          const swap = () => {
            cap.querySelector("b")!.textContent = slides[n].title;
            cap.querySelector("p")!.textContent = slides[n].body;
            cap.setAttribute("aria-labelledby", tab.id);
          };
          if (reduce) swap();
          else
            gsap.to(cap.children, {
              autoAlpha: 0,
              y: -10,
              duration: 0.25,
              stagger: 0.04,
              onComplete: () => {
                swap();
                gsap.fromTo(cap.children, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: EASE });
              },
            });
          tabs.forEach((t, k) => {
            t.setAttribute("aria-selected", String(k === n));
            t.tabIndex = k === n ? 0 : -1;
          });
          i = n;
        }
        if (focus) tabs[n].focus();
        run();
      });

      const cleanups: (() => void)[] = [];
      const on = <K extends keyof HTMLElementEventMap>(t: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
        t.addEventListener(type, fn);
        cleanups.push(() => t.removeEventListener(type, fn));
      };
      tabs.forEach((tab, k) => {
        on(tab, "click", () => show(k));
        on(tab, "keydown", (e) => {
          const fwd = e.key === (rtl ? "ArrowLeft" : "ArrowRight");
          const back = e.key === (rtl ? "ArrowRight" : "ArrowLeft");
          if (!fwd && !back) return;
          e.preventDefault();
          show((k + (fwd ? 1 : slideEls.length - 1)) % slideEls.length, true);
        });
      });
      const hold = () => {
        held = true;
        timer?.pause();
      };
      const release = () => {
        held = false;
        if (timer) timer.resume();
        else run();
      };
      on(wrap, "mouseenter", hold);
      on(wrap, "mouseleave", release);
      on(wrap, "focusin", hold);
      on(wrap, "focusout", (e) => {
        if (!wrap.contains(e.relatedTarget as Node)) release();
      });
      if (reduce) pauseBtn.hidden = true;
      on(pauseBtn, "click", () => {
        paused = !paused;
        pauseBtn.setAttribute("aria-label", paused ? labels.play : labels.pause);
        pauseBtn.innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
        run();
      });
      const start = () => {
        started = true;
        run();
      };
      ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: start });

      if (reduce) return () => cleanups.forEach((f) => f());

      // Intro, then the stage widens to the full width on scroll
      let alive = true;
      const intro = contextSafe!(() => {
        const stage = el.querySelector<HTMLElement>(".sa-stage")!;
        const slidesBox = el.querySelector(".sa-slides");
        const container = el.querySelector<HTMLElement>(".wrap")!;
        const ix = () => container.getBoundingClientRect().left + parseFloat(getComputedStyle(container).paddingLeft);
        const h1 = el.querySelector("h1")!;
        const split = SplitText.create(h1, { type: "lines", mask: "lines" });
        const tl = gsap.timeline({ paused: true, defaults: { ease: EASE } });
        tl.set(h1, { autoAlpha: 1 }, 0)
          .from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.1)
          .fromTo(el.querySelector(".t-over"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
          .fromTo(el.querySelectorAll(".sa-side [data-h]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.45)
          .fromTo(
            stage,
            { autoAlpha: 1, clipPath: () => `inset(100% ${ix()}px 0% ${ix()}px round 16px)` },
            { clipPath: () => `inset(0% ${ix()}px 0% ${ix()}px round 16px)`, duration: 1.5, ease: "expo.inOut" },
            0.25,
          )
          .fromTo(slidesBox, { scale: 1.3 }, { scale: 1.08, duration: 2.4 }, 0.25)
          .fromTo(el.querySelectorAll(".sa-ui [data-h], .sa-clients"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 1.05)
          .add(
            contextSafe!(() => {
              start();
              gsap
                .timeline({ scrollTrigger: { trigger: el, start: "top top", endTrigger: stage, end: "top 8%", scrub: 0.8, invalidateOnRefresh: true } })
                .fromTo(stage, { clipPath: () => `inset(0% ${ix()}px 0% ${ix()}px round 16px)` }, { clipPath: "inset(0% 0px 0% 0px round 0px)", ease: "none", immediateRender: false })
                .fromTo(slidesBox, { scale: 1.08 }, { scale: 1, ease: "none", immediateRender: false }, 0)
                .to(el.querySelector(".sa-top"), { yPercent: -10, autoAlpha: 0.5, ease: "none" }, 0);
            }),
          );
        ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => tl.play() });
      });
      document.fonts.ready.then(() => alive && intro());

      return () => {
        alive = false;
        cleanups.forEach((f) => f());
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-sa on-dark" data-hero="sa">
      <div className="sa-bg" aria-hidden="true" />
      <div className="wrap sa-top">
        <div>
          <span className="t-over" data-h="">
            {over}
          </span>
          <h1 className="t-display" data-h="">
            {title}
          </h1>
        </div>
        <div className="sa-side">
          <p className="t-lead" data-h="">
            {lead}
          </p>
          <div className="ctas" data-h="">
            <Link className="btn btn-accent" href={quote.href}>
              {quote.label}
              <Arrow />
            </Link>
            <Link className="btn btn-ghost-light" href={second.href}>
              {second.label}
            </Link>
          </div>
        </div>
      </div>
      <div className="sa-stage-wrap">
        <div className="sa-stage" data-h="">
          <div className="sa-slides">
            {slides.map((s, k) => (
              <div className="sa-slide" key={k}>
                <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" priority={k === 0} />
              </div>
            ))}
          </div>
        </div>
        <div className="sa-ui">
          <div className="wrap">
            <div className="sa-row" data-h="">
              <div className="sa-caption" id="sa-panel" role="tabpanel" aria-labelledby="sa-tab-0">
                <b>{slides[0].title}</b>
                <p>{slides[0].body}</p>
              </div>
              <button type="button" className="sa-pause" aria-label={labels.pause} dangerouslySetInnerHTML={{ __html: PAUSE_ICON }} />
            </div>
            <div className="sa-tabs" role="tablist" aria-label={labels.tablist} data-h="">
              {slides.map((s, k) => (
                <button
                  key={k}
                  type="button"
                  className="sa-tab"
                  role="tab"
                  id={`sa-tab-${k}`}
                  aria-controls="sa-panel"
                  aria-selected={k === 0}
                  tabIndex={k === 0 ? 0 : -1}
                >
                  <span className="sa-bar" aria-hidden="true" />
                  <i>{String(k + 1).padStart(2, "0")}</i>
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap sa-clients" data-h="">
        <span>{clientsLabel}</span>
        <ul>
          {clients.map((c) => (
            <li key={c}>
              <bdi>{c}</bdi>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
