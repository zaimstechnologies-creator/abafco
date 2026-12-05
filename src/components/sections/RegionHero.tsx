"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Img } from "@/content/types";
import { SplitLines } from "@/components/motion/SplitLines";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Chapter = { label: string; statement: string; image?: Img };

const LID = { sand: "bg-sand", night: "bg-night", paper: "bg-paper" } as const;

/**
 * Region home hero, full screen from the first frame, pinned and scrubbed.
 * The intro headline lifts away; each chapter is a full-screen scene (photo
 * crossfade + camera push and pan) whose statement types in as you scroll with
 * a gold leading glyph, then erases before the next scene; a chapter readout
 * and progress line track the story. At the end a panel in the next section's
 * colour rises with a notched edge.
 * Start states live in globals.css ([data-hero-*]); with reduced motion or no
 * JS only the intro shows (the chapters' content is repeated further down).
 */
export function RegionHero({
  kicker,
  title,
  body,
  image,
  illustrative,
  chapters,
  scrollCue,
  exitTone,
  children,
}: {
  kicker: string;
  title: string;
  body?: string;
  image: Img;
  illustrative: string;
  chapters: Chapter[];
  scrollCue: string;
  /** colour of the section that follows the hero */
  exitTone: keyof typeof LID;
  children?: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  // Hero photo first, then each chapter's own photo (no duplicates)
  const photos = [image, ...chapters.flatMap((c) => (c.image ? [c.image] : []))].filter(
    (p, i, all) => all.findIndex((q) => q.src === p.src) === i,
  );
  const photoOf = (c: Chapter) => (c.image ? photos.findIndex((p) => p.src === c.image!.src) : 0);
  const total = String(chapters.length).padStart(2, "0");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // pin the section, not the React root: GSAP wraps the pinned node in a spacer,
        // and React must still find its own root where it left it on navigation
        const el = root.current!.firstElementChild as HTMLElement;

        // On load: the camera settles, the copy rises
        gsap.fromTo("[data-hero-photo='0'] [data-hero-zoom]", { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "expo.out" });
        gsap.from("[data-hero-fade]", { autoAlpha: 0, y: 24, duration: 1.1, ease: "expo.out", stagger: 0.1, delay: 0.35 });

        const chapterEls = gsap.utils.toArray<HTMLElement>("[data-hero-chapter]");
        const U = 2.4; // timeline units per chapter (~0.9 screen of scroll): type, hold, erase
        const end = 1 + chapterEls.length * U;
        const T = end + 1.3;
        const dir = document.documentElement.dir === "rtl" ? -1 : 1;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: `+=${Math.round(T * 38)}%`,
            pin: true,
            scrub: 0.9,
          },
        });

        // continuous camera drift (push + pan) + progress line
        tl.to("[data-hero-media]", { scale: 1.12, xPercent: -3 * dir, duration: T }, 0)
          .to("[data-hero-bar]", { scaleX: 1, duration: T }, 0)
          // intro lifts away
          .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.3 }, 0)
          .to("[data-hero-intro]", { yPercent: -25, autoAlpha: 0, duration: 0.8, ease: "power1.in" }, 0.15);

        let shown = 0;
        chapterEls.forEach((ch, i) => {
          const s = 1 + i * U;
          const p = Number(ch.dataset.photo);
          if (p !== shown) {
            tl.to(`[data-hero-photo="${p}"]`, { autoAlpha: 1, duration: 0.6 }, s - 0.3).fromTo(
              `[data-hero-photo="${p}"] [data-hero-zoom]`,
              { scale: 1.2 },
              { scale: 1, duration: U + 0.4 },
              s - 0.3,
            );
            shown = p;
          }
          // Typed in glyph by glyph (letters; whole words in Arabic), the newest glyph in gold,
          // then erased from the start before the next scene
          const glyphs = ch.querySelectorAll("[data-hero-glyph]");
          const step = 0.85 / Math.max(glyphs.length, 1); // typed over 0.85 units
          const lag = step * Math.min(2, glyphs.length); // the newest ~2 glyphs stay gold
          tl.to(ch, { autoAlpha: 1, duration: 0.1 }, s)
            .fromTo(ch.querySelector("[data-hero-label]"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: "power2.out" }, s)
            .to(glyphs, { opacity: 1, color: "#c9a24b", duration: 0.01, stagger: step }, s + 0.1)
            .to(glyphs, { color: "#f7f5f1", duration: 0.01, stagger: step }, s + 0.1 + lag)
            // hold (fully readable) until the erase
            .to(glyphs, { opacity: 0, duration: 0.01, stagger: step * 0.45 }, s + U - 0.5)
            .to(ch.querySelector("[data-hero-label]"), { autoAlpha: 0, duration: 0.2 }, s + U - 0.25);
        });

        // exit: the next section's colour rises over the scene, notched edge first
        // (y: 0 clears the CSS start offset so only yPercent moves the panel)
        tl.fromTo("[data-hero-lid]", { y: 0, yPercent: 100 }, { y: 0, yPercent: 55, duration: 1, ease: "power2.inOut" }, end)
          .to("[data-hero-stage]", { scale: 0.95, duration: 1, ease: "power2.inOut" }, end)
          .to("[data-hero-hud]", { autoAlpha: 0, duration: 0.4 }, end)
          .to({}, { duration: 0.3 });      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
    <section className="relative h-svh min-h-[38rem] overflow-hidden bg-night text-paper">
      <div data-hero-stage className="absolute inset-0 overflow-hidden">
        {/* Photos */}
        <div data-hero-media className="absolute inset-0">
          {photos.map((p, i) => (
            <div key={p.src} data-hero-photo={i} className="absolute inset-0">
              <div data-hero-zoom className="absolute inset-0">
                <Image src={p.src} alt={i === 0 ? p.alt : ""} fill priority={i === 0} sizes="100vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-night/45" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-night/50" />
        <span className="label absolute end-5 top-24 rounded-sm bg-night/50 px-2 py-1 !text-[0.625rem] text-paper/70 sm:end-8 lg:end-12">
          {illustrative}
        </span>

        {/* Intro */}
        <div data-hero-intro className="container-site relative flex h-full flex-col justify-end pb-24 pt-28 sm:pb-28">
          <p data-hero-fade className="label text-gold">
            <span aria-hidden className="me-3 inline-block h-px w-8 bg-current align-middle" />
            {kicker}
          </p>
          <SplitLines onScroll={false} delay={0.15} className="mt-6">
            <h1 className="display max-w-6xl text-5xl sm:text-7xl lg:text-[7rem]">{title}</h1>
          </SplitLines>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            {body && (
              <p data-hero-fade className="max-w-xl text-lg text-paper/80">
                {body}
              </p>
            )}
            {children && <div data-hero-fade>{children}</div>}
          </div>
        </div>

        {/* Chapters: one statement per scene, typed in as you scroll */}
        {chapters.map((c, i) => (
          <div
            key={c.label}
            data-hero-chapter
            data-photo={photoOf(c)}
            aria-hidden
            className="container-site absolute inset-0 flex flex-col items-center justify-center pb-12 pt-36 text-center"
          >
            <p data-hero-label className="label text-gold">
              {String(i + 1).padStart(2, "0")} / {total} — {c.label}
            </p>
            <p className="mt-6 max-w-4xl text-3xl font-normal leading-[1.15] tracking-tight sm:text-[2.75rem] lg:text-5xl">
              <Glyphs text={c.statement} />
            </p>
          </div>
        ))}
      </div>

      {/* HUD: scroll cue + progress line */}
      <div data-hero-hud aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0">
        <div data-hero-cue className="mb-6 flex items-center justify-center gap-3 text-paper/60">
          <span className="relative h-8 w-px overflow-hidden bg-paper/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-hint_1.8s_ease-in-out_infinite] bg-gold" />
          </span>
          <span className="label">{scrollCue}</span>
        </div>
        <div className="h-0.5 bg-paper/15">
          <span data-hero-bar className="block h-full origin-left scale-x-0 bg-gold rtl:origin-right" />
        </div>
      </div>

      {/* Exit panel in the next section's colour; its top edge is notched in the middle */}
      <div
        data-hero-lid
        aria-hidden
        className={`absolute inset-x-0 bottom-0 h-full [clip-path:polygon(0_0,36%_0,calc(36%+2.5rem)_2.5rem,calc(64%-2.5rem)_2.5rem,64%_0,100%_0,100%_100%,0_100%)] ${LID[exitTone]}`}
      />
    </section>
    </div>
  );
}

/**
 * Splits a statement into glyph spans for the typing effect. Latin text types
 * letter by letter; Arabic types word by word so letters keep their joined forms.
 * Each word stays unbreakable, so lines only wrap at spaces.
 */
function Glyphs({ text }: { text: string }) {
  const words = text.split(" ");
  const arabic = /[؀-ۿ]/.test(text);
  return words.map((w, i) => (
    <span key={i}>
      <span className="inline-block whitespace-nowrap">
        {arabic ? (
          <span data-hero-glyph>{w}</span>
        ) : (
          [...w].map((ch, j) => (
            <span key={j} data-hero-glyph>
              {ch}
            </span>
          ))
        )}
      </span>
      {i < words.length - 1 ? " " : ""}
    </span>
  ));
}
