"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Service, Shared } from "@/content/types";
import { A, Arrow, Checks, h, num, Photo, T } from "./ui";

export function IraqServiceCards({ items, cta, t, start = 0 }: { items: Service[]; cta: { href: string; label: string }; t: Shared; start?: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const summaryId = useId();
  const [activeService, setActiveService] = useState<Service | null>(null);

  useEffect(() => {
    if (!activeService) return;
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [activeService]);

  const closeDialog = () => dialogRef.current?.close();

  return (
    <>
      <div className="service-card-grid">
        {items.map((s, i) => (
          <article className={`service-card${s.image ? "" : " no-image"}`} id={s.id} data-fx="" key={s.id}>
            {s.image && (
              <div className="service-card__image" data-fx="img">
                <Photo img={s.image} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 100vw, 50vw" />
                <span className="service-card__index">{num(start + i)}</span>
              </div>
            )}
            <div className="service-card__body">
              <div className="service-card__topline">
                <span className="service-card__eyebrow">{t.serviceLine}</span>
                {!s.image && <span className="service-card__index">{num(start + i)}</span>}
              </div>
              <h2 className="t-h3">{h(s.title)}</h2>
              <p className="service-card__summary t-small">
                <T v={s.summary} label={t.pendingLabel} />
              </p>
              {s.scope && (
                <div className="service-card__scope">
                  <span>{t.scope}</span>
                  <Checks items={s.scope} pendingLabel={t.pendingLabel} fx={false} />
                </div>
              )}
              <button
                type="button"
                className="btn btn-outline service-card__details-button"
                aria-haspopup="dialog"
                aria-label={`${t.moreDetails}: ${s.title}`}
                onClick={() => setActiveService(s)}
              >
                <span>{t.moreDetails}</span>
                <span className="service-card__toggle" aria-hidden="true">+</span>
              </button>
              <A href={cta.href} className="btn btn-primary service-card__contact">
                {cta.label}
                <Arrow />
              </A>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="service-dialog"
        data-lenis-prevent
        aria-labelledby={titleId}
        aria-describedby={summaryId}
        onClose={() => setActiveService(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        {activeService && (
          <>
            <header className="service-dialog__header">
              <div>
                <span className="service-card__eyebrow">{t.serviceLine}</span>
                <h2 id={titleId} className="t-h2">{h(activeService.title)}</h2>
              </div>
              <button type="button" className="service-dialog__close" onClick={closeDialog} aria-label={t.close}>
                <span aria-hidden="true">×</span>
              </button>
            </header>
            <div ref={scrollRef} className="service-dialog__scroll" data-lenis-prevent>
              <p id={summaryId} className="service-dialog__summary">
                <T v={activeService.summary} label={t.pendingLabel} />
              </p>
              {activeService.scope && <Checks items={activeService.scope} pendingLabel={t.pendingLabel} />}
              <ServiceDetail s={activeService} />
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

function ServiceDetail({ s }: { s: Service }) {
  if (!s.paragraphs && !s.table && !s.cards && !s.groups && !s.note && !s.gallery) return null;
  return (
    <div className="sdetail">
      {s.paragraphs && (
        <div className="sdetail-text">
          {s.paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      )}
      {s.cards && (
        <ul className="scards">
          {s.cards.map((c) => (
            <li key={c.title}>
              <div className="pic">
                <Photo img={c.image} sizes="180px" />
              </div>
              <b>{c.title}</b>
              <span>{c.text}</span>
            </li>
          ))}
        </ul>
      )}
      {s.table && (
        <div className="stable">
          <h3>{s.table.title}</h3>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  {s.table.cols.map((c) => (
                    <th key={c} scope="col">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((cell, k) => (k === 0 ? <th key={k} scope="row">{cell}</th> : <td key={k}>{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {s.groups && (
        <div className="lists">
          {s.groups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul className="checks">
                {g.items.map((it) => (
                  <li key={typeof it === "string" ? it : it.term}>
                    <span>
                      {typeof it === "string" ? it : <><b>{it.term}:</b> {it.text}</>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {s.note && <p className="snote">{s.note}</p>}
      {s.gallery && (
        <ul className="sgallery">
          {s.gallery.map((g) => (
            <li key={g.src}>
              <Photo img={g} sizes="(max-width: 700px) 50vw, 300px" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
