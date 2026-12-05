"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Img } from "@/content/types";
import { GULF_MAP } from "@/content/gulf-map";
import { SplitLines } from "@/components/motion/SplitLines";
import { LinkButton } from "@/components/ui/LinkButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RegionKey = "ksa" | "iraq" | "uae";
type Region = { key: RegionKey; href: string; name: string; short: string; sectors: string; body: string; image: Img };

type Props = {
  regions: Region[];
  t: {
    title: string;
    subtitle: string;
    enter: string;
    scrollCue: string;
    illustrative: string;
    imageryNote: string;
    companyName: string;
    rights: string;
  };
};

const M = GULF_MAP;
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Map units back to degrees (same projection as the generator script). */
const COS = Math.cos((25 * Math.PI) / 180);
const toLatLon = (x: number, y: number) => ({ lon: x / (COS * 10) + 30, lat: 40 - y / 10 });
const center = (k: RegionKey) => {
  const [x0, y0, x1, y1] = M.boxes[k];
  return toLatLon((x0 + x1) / 2, (y0 + y1) / 2);
};
const coords = (k: RegionKey | null) => {
  const c = k ? center(k) : toLatLon(M.width / 2, M.height / 2);
  return `${c.lat.toFixed(1)}°N · ${c.lon.toFixed(1)}°E`;
};

/** A viewBox at the container's aspect that frames `box`, leaving room for the info panel. */
function frame(box: readonly number[] | null, w: number, h: number, rtl: boolean) {
  const aspect = w / h;
  if (!box) {
    // whole map, contained
    const vw = Math.max(M.width, M.height * aspect);
    const vh = vw / aspect;
    return `${(M.width - vw) / 2} ${(M.height - vh) / 2} ${vw} ${vh}`;
  }
  const pad = 14;
  const [x0, y0, x1, y1] = box;
  // small countries (UAE) get a minimum frame so the dots stay dots
  const bw = Math.max(x1 - x0 + pad * 2, 120);
  const bh = Math.max(y1 - y0 + pad * 2, 100);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  if (aspect >= 1) {
    // panel on the end side: country sits in the start 55%
    const vw = Math.max(bw / 0.55, bh * aspect);
    const vh = vw / aspect;
    const at = rtl ? 0.7 : 0.3;
    return `${cx - vw * at} ${cy - vh / 2} ${vw} ${vh}`;
  }
  // phone: panel at the bottom, country in the top part
  const vh = Math.max(bh / 0.42, bw / aspect);
  const vw = vh * aspect;
  return `${cx - vw / 2} ${cy - vh * 0.28} ${vw} ${vh}`;
}

/**
 * Landing: a dotted map of the Gulf. Scrolling flies the camera to each region
 * in turn (Saudi Arabia → Iraq → UAE), lights it up and shows its panel, then
 * pulls back to all three. A dock with the three region links stays on screen
 * throughout. Reduced motion / no JS: static map with all three regions lit.
 */
export function MapJourney({ regions, t }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = root.current!.querySelector<HTMLElement>("[data-stage]")!;
        const svg = root.current!.querySelector("svg")!;
        const rtl = document.documentElement.dir === "rtl";
        const view = (k: RegionKey | null) => () =>
          frame(k ? M.boxes[k] : null, stage.clientWidth, stage.clientHeight, rtl);

        gsap.set(svg, { attr: { viewBox: view(null)() } });

        // On load
        gsap.from("[data-dots]", { autoAlpha: 0, duration: 1.6, ease: "power2.out", stagger: 0.15 });
        gsap.from("[data-fade]", { autoAlpha: 0, y: 16, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.5 });
        gsap.from("[data-dock-item]", { autoAlpha: 0, y: 24, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.7 });

        // Scroll journey
        const keys: RegionKey[] = ["ksa", "iraq", "uae"];
        const fly = { duration: 1, ease: "power2.inOut" };
        const tl = gsap.timeline({ defaults: { ease: "none" } });

        tl.to("[data-intro]", { autoAlpha: 0, y: -40, duration: 0.4, ease: "power1.in" }, 0.6);
        keys.forEach((k, i) => {
          const at = 0.6 + i * 1.8;
          tl.to(svg, { attr: { viewBox: view(k) }, ...fly }, at)
            .to(`[data-gold="${k}"]`, { autoAlpha: 1, duration: 0.5 }, at + 0.3)
            .to("[data-others]", { autoAlpha: 0.45, duration: 0.5 }, at)
            .fromTo(`[data-panel="${k}"]`, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, at + 0.6);
          if (i > 0) {
            const prev = keys[i - 1];
            tl.to(`[data-panel="${prev}"]`, { autoAlpha: 0, y: -30, duration: 0.3, ease: "power1.in" }, at)
              .to(`[data-gold="${prev}"]`, { autoAlpha: 0.35, duration: 0.5 }, at);
          }
        });
        const end = 0.6 + keys.length * 1.8;
        tl.to(svg, { attr: { viewBox: view(null) }, ...fly }, end)
          .to("[data-panel='uae']", { autoAlpha: 0, y: -30, duration: 0.3, ease: "power1.in" }, end)
          .to("[data-gold]", { autoAlpha: 1, duration: 0.5 }, end + 0.3)
          .to("[data-others]", { autoAlpha: 1, duration: 0.5 }, end + 0.3)
          .fromTo("[data-outro]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, end + 0.6)
          .to({}, { duration: 0.6 });

        // Which region is in focus (dock, rail and readout)
        const steps: (RegionKey | null)[] = [null, "ksa", "iraq", "uae", null];
        const marks = [0, 1.1, 2.9, 4.7, 6.5];
        let current = -1;
        const setStep = (s: number) => {
          if (s === current) return;
          current = s;
          const k = steps[s];
          root.current!.querySelectorAll<HTMLElement>("[data-dock-item]").forEach((el) => {
            el.dataset.active = String(el.dataset.dockItem === k);
          });
          root.current!.querySelectorAll<HTMLElement>("[data-rail-dot]").forEach((el, i) => {
            el.dataset.active = String(i === s);
          });
          const sector = root.current!.querySelector<HTMLElement>("[data-sector]")!;
          const pos = root.current!.querySelector<HTMLElement>("[data-coords]")!;
          sector.textContent = k ? regions.find((r) => r.key === k)!.short : "GCC";
          pos.textContent = coords(k);
        };
        setStep(0);

        ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: "+=560%",
          pin: true,
          scrub: 1,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const time = self.progress * tl.duration();
            let s = 0;
            marks.forEach((m, i) => {
              if (time >= m) s = i;
            });
            setStep(s);
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-gold]", { autoAlpha: 1 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section data-stage className="relative h-svh min-h-[36rem] overflow-hidden bg-night text-paper">
        {/* Map */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${M.width} ${M.height}`}
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          strokeLinecap="round"
          strokeWidth={M.dot}
        >
          <g data-others>
            <path data-dots d={M.paths.other} stroke="#f7f5f1" strokeOpacity={0.2} />
            <path data-dots d={M.paths.iraq + M.paths.ksa + M.paths.uae} stroke="#e3cf9c" strokeOpacity={0.45} />
          </g>
          {(["ksa", "iraq", "uae"] as const).map((k) => (
            <path key={k} data-gold={k} d={M.paths[k]} stroke="#c9a24b" className="invisible opacity-0" />
          ))}
          {/* Al Khobar: KSA head office */}
          <g transform={`translate(${M.khobar[0]} ${M.khobar[1]})`}>
            <circle r={3.2} fill="none" stroke="#e3cf9c" strokeWidth={0.4} className="origin-center animate-[map-ping_2.4s_ease-out_infinite] [transform-box:fill-box]" />
            <circle r={1.1} fill="#e3cf9c" />
          </g>
        </svg>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(11,27,43,0.85))]" />

        {/* Telemetry readout */}
        <div aria-hidden className="label absolute start-5 top-24 hidden space-y-1 rounded-sm border border-paper/10 bg-night/60 px-3 py-2 text-paper/60 backdrop-blur-sm sm:start-8 sm:block lg:start-12">
          <p>
            <span className="text-gold">SECTOR</span> <span data-sector>GCC</span>
          </p>
          <p data-coords>{coords(null)}</p>
        </div>

        {/* Step rail */}
        <div aria-hidden className="absolute end-5 top-1/2 hidden -translate-y-1/2 flex-col gap-4 sm:end-8 md:flex lg:end-6">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              data-rail-dot
              data-active={i === 0}
              className="block size-2 rounded-full border border-paper/40 transition-colors duration-300 data-[active=true]:border-gold data-[active=true]:bg-gold"
            />
          ))}
        </div>

        {/* Intro */}
        <div data-intro className="container-site relative flex h-full flex-col justify-center pb-32 pt-24">
          <p data-fade className="label text-gold">
            <span aria-hidden className="me-3 inline-block h-px w-8 bg-current align-middle" />
            ABAFCO · {t.companyName}
          </p>
          <SplitLines onScroll={false} delay={0.2} className="mt-6">
            <h1 className="display max-w-4xl text-5xl sm:text-7xl lg:text-8xl">{t.title}</h1>
          </SplitLines>
          <p data-fade className="mt-6 max-w-md text-lg text-paper/75">
            {t.subtitle}
          </p>
          <p data-fade className="mt-10 flex items-center gap-3 text-paper/60">
            <span aria-hidden className="relative h-8 w-px overflow-hidden bg-paper/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-hint_1.8s_ease-in-out_infinite] bg-gold" />
            </span>
            <span className="label">{t.scrollCue}</span>
          </p>
        </div>

        {/* Region panels */}
        {regions.map((r, i) => (
          <div
            key={r.key}
            className="pointer-events-none absolute inset-x-4 bottom-28 sm:inset-x-8 md:inset-x-auto md:end-16 md:bottom-auto md:top-1/2 md:w-[26rem] md:-translate-y-1/2 lg:end-24"
          >
          <article
            data-panel={r.key}
            className="pointer-events-auto invisible rounded-sm border border-paper/10 bg-night-2/85 p-5 opacity-0 backdrop-blur-md md:p-6"
          >
            <div className="relative mb-5 hidden aspect-[16/9] overflow-hidden rounded-sm md:block">
              <Image src={r.image.src} alt={r.image.alt} fill sizes="26rem" className="object-cover" />
              <span className="label absolute bottom-2 end-2 rounded-sm bg-night/60 px-1.5 py-0.5 !text-[0.5625rem] text-paper/70">
                {t.illustrative}
              </span>
            </div>
            <p className="label text-gold">
              {num(i)} — {r.short}
            </p>
            <h2 className="display mt-2 text-4xl lg:text-5xl">{r.name}</h2>
            <p className="mt-3 text-sm text-paper/75">{r.body}</p>
            <p className="label mt-3 text-gold-soft/80">{r.sectors}</p>
            <LinkButton href={r.href} className="mt-5">
              {t.enter} · {r.name}
            </LinkButton>
          </article>
          </div>
        ))}

        {/* Outro */}
        <div data-outro className="invisible absolute inset-x-0 top-24 text-center opacity-0 sm:top-28">
          <p className="display mx-auto max-w-2xl px-5 text-3xl sm:text-5xl">{t.subtitle}</p>
        </div>
      </section>

      {/* Region dock: always on screen */}
      <nav aria-label={t.title} className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl sm:bottom-5">
        <ul className="grid grid-cols-3 gap-1.5 rounded-sm border border-paper/10 bg-night/80 p-1.5 text-paper backdrop-blur-md">
          {regions.map((r, i) => (
            <li key={r.key} data-dock-item={r.key} data-active="false" className="group/dock">
              <Link
                href={r.href}
                className="flex min-h-14 items-center gap-3 rounded-sm px-2.5 py-2 transition-colors duration-300 hover:bg-paper/10 group-data-[active=true]/dock:bg-gold group-data-[active=true]/dock:text-night"
              >
                <span className="relative hidden size-10 shrink-0 overflow-hidden rounded-sm sm:block">
                  <Image src={r.image.src} alt="" fill sizes="40px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="label block text-gold group-data-[active=true]/dock:text-night/70">
                    {num(i)} · {r.short}
                  </span>
                  <span className="block truncate text-sm font-medium">{r.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="relative bg-night pb-32 pt-12 text-paper/50">
        <div className="container-site flex flex-col gap-4 text-xs sm:flex-row sm:justify-between">
          <p>© 2026 ABAFCO — {t.companyName}. {t.rights}</p>
          <p className="max-w-xl">{t.imageryNote}</p>
        </div>
      </footer>

      <noscript>
        <style>{`[data-gold]{visibility:visible!important;opacity:1!important}`}</style>
      </noscript>
    </div>
  );
}
