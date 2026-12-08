"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { TrackDoc } from "@/content/types";

type Labels = { open: string; close: string; prev: string; next: string; issuedBy: string; scope: string };

const svg = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

/** The single documents of one track-record group as a grid; each opens a preview with its details */
export function KsDocGrid({ items, labels }: { items: TrackDoc[]; labels: Labels }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const titleId = useId();
  const d = items[at];
  const n = items.length;

  const open = (k: number) => {
    setAt(k);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();
  const step = useCallback((by: number) => setAt((k) => (k + by + n) % n), [n]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const rtl = getComputedStyle(dlg).direction === "rtl";
      step((e.key === "ArrowRight") !== rtl ? 1 : -1);
    };
    dlg.addEventListener("keydown", onKey);
    return () => dlg.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <>
      <div className="ks-dgrid">
        {items.map((it, k) => (
          <button key={it.image.alt} type="button" className="ks-dcard" onClick={() => open(k)} aria-haspopup="dialog" aria-label={`${labels.open}: ${it.kind}, ${it.issuer}`}>
            <span className="ks-dcard-img">
              <Image src={it.image.src} alt="" fill sizes="(max-width: 900px) 45vw, 200px" placeholder="blur" />
              <span className="ks-dcard-zoom">{svg(<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5" /></>)}</span>
            </span>
            <span className="ks-dcard-meta">
              <small>{it.kind}</small>
              <b>{it.issuer}</b>
              <em aria-hidden="true">{labels.open}</em>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={ref}
        className="ks-dview"
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="ks-dview-in">
          <div className="ks-dview-img">
            <Image key={d.image.alt} src={d.image.src} alt={d.image.alt} sizes="(max-width: 900px) 92vw, 760px" placeholder="blur" />
          </div>
          <div className="ks-dview-info">
            <button type="button" className="ks-dview-x" onClick={close} aria-label={labels.close}>
              {svg(<path d="M6 6l12 12M18 6 6 18" />)}
            </button>
            <span className="t-over">{d.kind}</span>
            <h3 id={titleId}>{d.title}</h3>
            <dl>
              <div>
                <dt>{labels.issuedBy}</dt>
                <dd>{d.issuer}</dd>
              </div>
              {d.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {d.text && <p>{d.text}</p>}
            {d.items && (
              <>
                <h4>{labels.scope}</h4>
                <ul className="ks-list">
                  {d.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </>
            )}
            {n > 1 && (
              <div className="ks-dview-nav">
                <button type="button" onClick={() => step(-1)} aria-label={labels.prev}>
                  {svg(<path d="M15 6l-6 6 6 6" />)}
                </button>
                <span dir="ltr">
                  {at + 1} / {n}
                </span>
                <button type="button" onClick={() => step(1)} aria-label={labels.next}>
                  {svg(<path d="M9 6l6 6-6 6" />)}
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
