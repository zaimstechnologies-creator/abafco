"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Map as MapLibre, LngLatBoundsLike, LngLatLike } from "maplibre-gl";
import shapes from "@/content/country-shapes.json";
import { SplitLines } from "@/components/motion/SplitLines";

gsap.registerPlugin(useGSAP);

type RegionKey = "ksa" | "iraq";
type Region = { key: RegionKey; href: string; name: string; sectors: string; flag: StaticImageData };

/** Free OpenStreetMap vector tiles, no key needed (credit shown on the map) */
const STYLE = "https://tiles.openfreemap.org/styles/dark";
/** Head offices: Al Khobar (KSA) and Basra (Iraq, from the 2026 company profile) */
const OFFICE: Record<RegionKey, [number, number]> = { ksa: [50.2083, 26.2794], iraq: [47.7804, 30.5085] };
const ID: Record<RegionKey, number> = { ksa: 1, iraq: 2 };

function fallbackStyleImage(id: string) {
  if (id === "circle-11") {
    const size = 11;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if ((x - 5) ** 2 + (y - 5) ** 2 <= 16) data.set([101, 101, 101, 255], (y * size + x) * 4);
      }
    }
    return { width: size, height: size, data };
  }
  if (id === "wood-pattern") return { width: 1, height: 1, data: new Uint8Array([32, 32, 32, 255]) };
  return null;
}

/** Bounding box of a country outline, as [[west, south], [east, north]] */
function bounds(key: RegionKey): [[number, number], [number, number]] {
  const f = shapes.features.find((x) => x.properties.key === key)!;
  const pts: number[][] = [];
  const walk = (c: unknown): void => {
    if (typeof (c as number[])[0] === "number") pts.push(c as number[]);
    else (c as unknown[]).forEach(walk);
  };
  walk(f.geometry.coordinates); // Polygon or MultiPolygon
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]];
}
const BOUNDS = { ksa: bounds("ksa"), iraq: bounds("iraq") };
const HOME: LngLatBoundsLike = [
  [Math.min(BOUNDS.ksa[0][0], BOUNDS.iraq[0][0]), BOUNDS.ksa[0][1]],
  [Math.max(BOUNDS.ksa[1][0], BOUNDS.iraq[1][0]), BOUNDS.iraq[1][1]],
];

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Landing: two flags (Saudi Arabia, Iraq) beside a real, interactive map
 * (MapLibre GL + OpenFreeMap tiles), all on the first screen.
 * - Hovering or focusing a flag flies the map to that country and lights it;
 *   hovering a country on the map lights it too.
 * - Choosing a flag or a country: the map centres on the country, then zooms
 *   in cinematically to its ABAFCO office, fades to the region site's night
 *   colour and opens that site.
 * Modified clicks (new tab) and reduced motion behave as plain links. If the map
 * cannot load (no WebGL, offline), the flags still work as links.
 */
export function RegionSelector({
  regions,
  t,
}: {
  regions: Region[];
  t: { title: string; subtitle: string; enter: string; mapLabel: string; companyName: string; rights: string };
}) {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibre | null>(null);
  const leave = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = useRef(false);
  const loaded = useRef(false); // read inside map event handlers, so a ref rather than state
  const chooseRef = useRef<(r: Region) => void>(undefined); // lets map clicks call the latest `choose`
  const router = useRouter();
  const [hover, setHover] = useState<RegionKey | null>(null);
  const [going, setGoing] = useState<RegionKey | null>(null);
  const [ready, setReady] = useState(false);
  const lit = going ?? hover;

  // Camera padding. On desktop the map runs under the copy column, so keep the countries clear of it.
  const padding = () => {
    const w = box.current?.clientWidth ?? 800;
    const p = Math.round(Math.min(64, w * 0.08));
    const pad = { top: p + 24, bottom: p, left: p, right: p };
    const c = copy.current?.getBoundingClientRect();
    if (c && window.innerWidth >= 1024) {
      if (document.documentElement.dir === "rtl") pad.right = Math.round(window.innerWidth - c.left) + p;
      else pad.left = Math.round(c.right) + p;
    }
    return pad;
  };

  // Light a country on the map (feature state drives the gold fill and outline)
  const light = (k: RegionKey | null) => {
    const m = map.current;
    if (!m?.getSource("countries")) return;
    (["ksa", "iraq"] as const).forEach((c) => m.setFeatureState({ source: "countries", id: ID[c] }, { lit: c === k }));
  };

  // Map setup (client only)
  useEffect(() => {
    let alive = true;
    let instance: MapLibre | null = null;
    import("maplibre-gl").then((maplibregl) => {
      if (!alive || !box.current) return;
      // The bundler moves MapLibre away from its worker file, so point at it explicitly
      maplibregl.setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);
      const ar = document.documentElement.lang === "ar";
      let m: MapLibre;
      try {
        m = new maplibregl.Map({
          container: box.current,
          style: STYLE,
          bounds: HOME,
          fitBoundsOptions: { padding: padding() },
          attributionControl: false, // added below, on the map side
          dragRotate: false,
          pitchWithRotate: false,
          renderWorldCopies: false,
          minZoom: 2,
          maxZoom: 15,
        });
      } catch {
        return; // no WebGL: the flags still work as links
      }
      instance = m;
      map.current = m;
      m.setMissingStyleImageResolver((id) => {
        if (id === "circle-11" && m.hasImage("circle_11")) {
          m.addImage(id, m.getImage("circle_11").data);
          return;
        }
        const image = fallbackStyleImage(id);
        if (image) m.addImage(id, image);
      });
      m.touchZoomRotate.disableRotation();
      m.addControl(new maplibregl.NavigationControl({ showCompass: false }), ar ? "bottom-left" : "bottom-right");
      m.addControl(new maplibregl.AttributionControl({ compact: true }), ar ? "bottom-left" : "bottom-right");

      m.on("load", () => {
        // Brand colours and label language
        m.setPaintProperty("background", "background-color", "#0b1b2b");
        m.setPaintProperty("water", "fill-color", "#07131f");
        for (const l of m.getStyle().layers) {
          if (l.type === "symbol" && m.getLayoutProperty(l.id, "text-field")) {
            m.setLayoutProperty(l.id, "text-field", ["coalesce", ["get", ar ? "name:ar" : "name:en"], ["get", "name"]]);
          }
        }

        m.addSource("countries", { type: "geojson", data: shapes as GeoJSON.FeatureCollection });
        // Fades out as the camera gets close, so streets and places take over
        m.addLayer(
          {
            id: "country-fill",
            type: "fill",
            source: "countries",
            paint: {
              "fill-color": "#c9a24b",
              "fill-opacity": ["interpolate", ["linear"], ["zoom"], 5, ["case", ["boolean", ["feature-state", "lit"], false], 0.28, 0.07], 9, 0],
            },
          },
          "boundary_state",
        );
        m.addLayer(
          {
            id: "country-line",
            type: "line",
            source: "countries",
            paint: {
              "line-color": "#c9a24b",
              "line-width": ["case", ["boolean", ["feature-state", "lit"], false], 2.2, 1],
              "line-opacity": ["interpolate", ["linear"], ["zoom"], 7, ["case", ["boolean", ["feature-state", "lit"], false], 1, 0.45], 10, 0.2],
            },
          },
          "boundary_state",
        );

        // Hovering a country on the map lights it and its flag; clicking it chooses it
        m.on("mousemove", "country-fill", (e) => {
          const k = e.features?.[0]?.properties?.key as RegionKey | undefined;
          if (!k || busy.current) return;
          m.getCanvas().style.cursor = "pointer";
          setHover(k);
          light(k);
        });
        m.on("mouseleave", "country-fill", () => {
          if (busy.current) return;
          m.getCanvas().style.cursor = "";
          setHover(null);
          light(null);
        });
        m.on("click", "country-fill", (e) => {
          const k = e.features?.[0]?.properties?.key as RegionKey | undefined;
          const r = regions.find((x) => x.key === k);
          if (r) chooseRef.current?.(r);
        });
        // Credit starts collapsed to its (i) button
        box.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
        loaded.current = true;
        setReady(true);
      });

      // Office markers
      (Object.keys(OFFICE) as RegionKey[]).forEach((k) => {
        const el = document.createElement("span");
        el.className = "map-office";
        el.setAttribute("aria-hidden", "true");
        new maplibregl.Marker({ element: el }).setLngLat(OFFICE[k]).addTo(m);
      });
    });
    return () => {
      alive = false;
      clearTimeout(leave.current);
      instance?.remove();
      map.current = null;
      // Back/forward can bring this page back without a fresh mount: start over cleanly
      busy.current = false;
      loaded.current = false;
      setGoing(null);
      setHover(null);
      setReady(false);
    };
    // The map is created once; regions never change on this page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-fade]", { autoAlpha: 0, y: 16, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.3 });
        gsap.from("[data-flag]", { autoAlpha: 0, y: 32, duration: 1.1, ease: "expo.out", stagger: 0.12, delay: 0.5 });
      });
    },
    { scope: root },
  );

  // Flag hover/focus: fly to the country (or back to both when leaving)
  const focus = (k: RegionKey | null) => {
    if (busy.current) return;
    clearTimeout(leave.current);
    const run = () => {
      setHover(k);
      light(k);
      const m = map.current;
      if (!m) return;
      const target = k ? BOUNDS[k] : HOME;
      if (reduced()) m.fitBounds(target, { padding: padding(), animate: false });
      else m.fitBounds(target, { padding: padding(), duration: 1300, essential: true });
    };
    // Leaving waits a moment, so moving between the two flags doesn't bounce the map
    if (k) run();
    else leave.current = setTimeout(run, 180);
  };

  const wait = (m: MapLibre) => new Promise<void>((done) => m.once("moveend", () => done()));

  // Context-safe, so these tweens are undone when the page is left (Back then shows the landing as new)
  const hideUi = contextSafe((k: RegionKey) => {
    gsap.to("[data-ui]", { autoAlpha: 0, y: -12, duration: 0.5, ease: "power2.in" });
    gsap.to(`[data-flag]:not([data-flag="${k}"])`, { autoAlpha: 0, duration: 0.4 });
  });
  const veilThen = contextSafe((href: string) => {
    gsap.to("[data-veil]", { autoAlpha: 1, duration: 0.5, ease: "power1.in", onComplete: () => router.push(href) });
  });

  // Choose a country: centre on it, zoom in to the office, fade, open its site
  const choose = async (r: Region) => {
    if (busy.current) return;
    busy.current = true;
    clearTimeout(leave.current);
    setGoing(r.key);
    light(r.key);
    router.prefetch(r.href);
    const m = map.current;
    hideUi(r.key);
    if (m && loaded.current) {
      m.stop();
      m.dragPan.disable();
      m.scrollZoom.disable();
      const pad = padding();
      // 1. centre the country
      m.fitBounds(BOUNDS[r.key], { padding: pad, duration: 1000, essential: true });
      await wait(m);
      // 2. glide towards the office
      m.flyTo({ center: OFFICE[r.key] as LngLatLike, zoom: 8, padding: pad, duration: 1500, curve: 1.3, essential: true });
      await wait(m);
      // 3. final push in to street level, tilting for depth; the page opens once it lands
      m.easeTo({ zoom: 14, pitch: 55, padding: pad, duration: 2200, easing: (x) => 1 - Math.pow(1 - x, 3), essential: true });
      await wait(m);
    }
    veilThen(r.href);
  };

  useEffect(() => {
    chooseRef.current = choose;
  });

  const onFlagClick = (e: React.MouseEvent<HTMLAnchorElement>, r: Region) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || reduced()) return;
    e.preventDefault();
    choose(r);
  };

  return (
    <div ref={root} className="relative flex h-svh min-h-[40rem] flex-col overflow-hidden bg-night text-paper lg:block">
      {/* Real map: full screen on desktop; on phones and tablets it fills the space above the flags */}
      <div className="relative mt-16 min-h-0 flex-1 lg:absolute lg:inset-0 lg:mt-0">
        {/* Fade-in lives on this wrapper: the map element's own classes are managed by MapLibre */}
        <div className={`h-full w-full overflow-hidden transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <div ref={box} role="region" aria-label={t.mapLabel} className="h-full w-full" />
        </div>
        {/* Desktop: dark cover behind the copy and flags, fading into the map; and a soft edge under the header */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 start-0 hidden w-[62%] bg-gradient-to-r from-night via-night/85 to-transparent lg:block rtl:bg-gradient-to-l" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-night to-transparent lg:h-24" />
      </div>

      {/* Copy and flags */}
      <div className="container-site pointer-events-none relative shrink-0 pb-6 pt-5 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-16 lg:pt-20">
        <div ref={copy} className="pointer-events-auto lg:max-w-[38rem] xl:max-w-[42%]">
          <div data-ui>
            <p data-fade className="label text-gold">
              ABAFCO · {t.companyName}
            </p>
            <SplitLines onScroll={false} delay={0.15} className="mt-4 md:mt-6">
              <h1 className="display text-4xl sm:text-6xl lg:text-7xl">{t.title}</h1>
            </SplitLines>
            <p data-fade className="mt-3 max-w-md text-paper/75 md:mt-5 md:text-lg">
              {t.subtitle}
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-3 md:mt-10 md:gap-5">
            {regions.map((r) => (
              <li key={r.key} data-flag={r.key}>
                <Link
                  href={r.href}
                  onClick={(e) => onFlagClick(e, r)}
                  onPointerEnter={() => focus(r.key)}
                  onPointerLeave={() => focus(null)}
                  onFocus={() => focus(r.key)}
                  onBlur={() => focus(null)}
                  className={`group block rounded-sm border p-2 transition-[border-color,background-color,transform] duration-300 ease-out-soft md:p-3 ${
                    lit === r.key ? "-translate-y-1 border-gold bg-paper/10" : "border-paper/15 bg-night-2/70"
                  }`}
                >
                  <span className="relative block aspect-[3/2] overflow-hidden rounded-[2px]">
                    <Image src={r.flag} alt="" fill sizes="(min-width: 768px) 18vw, 45vw" className="object-cover" priority />
                  </span>
                  <span className="mt-3 block px-1 text-lg font-medium leading-tight md:text-2xl">{r.name}</span>
                  <span className="label mt-1 block px-1 !text-[0.625rem] text-paper/55">{r.sectors}</span>
                  <span className="label mt-3 flex items-center gap-2 px-1 pb-1 text-gold">
                    {t.enter}
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p data-ui className="mt-5 text-xs text-paper/40 lg:mt-10">
            © 2026 ABAFCO, {t.companyName}. {t.rights}
          </p>
        </div>
      </div>

      {/* Fades to the region site's first colour just before it opens */}
      <div data-veil aria-hidden className="pointer-events-none invisible absolute inset-0 z-50 bg-night opacity-0" />
    </div>
  );
}
