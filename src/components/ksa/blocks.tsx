import Image from "next/image";
import Link from "next/link";
import type { Block, Contact, Figure, Group, KImg, Line, Shared, Step } from "@/content/types";
import { A, Arrow, h, T } from "@/components/site/ui";
import { clientLogos } from "@/components/assets/images/ksa/clients";
import "./ksa.css";
import "../site/pages.css";

/* KSA site building blocks. No numbered labels anywhere: order is shown by layout, lines and arrows. */

function Pic({ img, sizes, priority = false }: { img?: KImg; sizes: string; priority?: boolean }) {
  // A missing photo leaves a clean empty frame, to be filled later
  if (!img) return <div className="ks-blank" aria-hidden="true" />;
  return <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} placeholder="blur" />;
}

/** Hero: text on a navy grid, the photo held in a framed portrait card */
export function KsHero({
  over,
  title,
  lead,
  image,
  ctas,
  meta,
  facts,
}: {
  over: string;
  title: string;
  lead: string;
  image?: KImg;
  ctas?: { href: string; label: string; primary?: boolean }[];
  meta?: string[];
  facts?: string[][];
}) {
  return (
    <section className="ks-hero on-dark">
      <div className="wrap ks-hero-in">
      <div className="ks-hero-text">
        <span className="t-over">{over}</span>
        <h1 className="t-h1 ks-display">{h(title)}</h1>
        <p className="t-lead" data-fx="">
          {lead}
        </p>
        {ctas && (
          <div className="ks-ctas" data-fx="">
            {ctas.map((c) => (
              <A key={c.href} href={c.href} className={`btn ${c.primary ? "btn-accent" : "btn-ghost-light"}`}>
                {c.label}
                {c.primary && <Arrow />}
              </A>
            ))}
          </div>
        )}
        {meta && (
          <ul className="ks-meta" data-fx="">
            {meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
        {facts && (
          <dl className="ks-facts" data-fx="kids">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="ks-hero-img">
        <div className="ks-hero-pic" data-fx="img">
          <Pic img={image} sizes="(max-width: 900px) 90vw, 440px" priority />
        </div>
      </div>
      </div>
    </section>
  );
}

/** Full-width photo band with text over a navy shade */
export function KsBanner({ over, title, body, image, link, as = "h2", children }: { over: string; title: string; body: string; image?: KImg; link?: { href: string; label: string }; as?: "h1" | "h2"; children?: React.ReactNode }) {
  const H = as;
  return (
    <section className="ks-banner on-dark">
      <div className="ks-banner-img">
        <Pic img={image} sizes="100vw" priority={as === "h1"} />
      </div>
      <div className="wrap ks-banner-in">
        <span className="t-over">{over}</span>
        <H className={as === "h1" ? "t-h1" : "t-h2"}>{h(title)}</H>
        <p className="t-lead" data-fx="">
          {body}
        </p>
        {link && (
          <A href={link.href} className="btn btn-accent" data-fx="">
            {link.label}
            <Arrow />
          </A>
        )}
        {children}
      </div>
    </section>
  );
}

/** Photo beside text */
export function KsSplit({ image, children, reverse = false, tall = true }: { image?: KImg; children: React.ReactNode; reverse?: boolean; tall?: boolean }) {
  return (
    <div className={`ks-split${reverse ? " reverse" : ""}`}>
      <div className={`ks-photo${tall ? "" : " short"}`} data-fx="img">
        <Pic img={image} sizes="(max-width: 900px) 100vw, 560px" />
      </div>
      <div>{children}</div>
    </div>
  );
}

/** Figures in a row */
export function KsStats({ items, t, dark = false }: { items: Figure[]; t: Shared; dark?: boolean }) {
  return (
    <dl className={`ks-stats${dark ? " dark" : ""}`} data-fx="kids">
      {items.map((f) => (
        <div key={f.label}>
          <dd>
            <T v={f.value} label={t.pendingLabel} />
          </dd>
          <dt>{f.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Photo cards linking to each core service */
export function KsCards({ items, href }: { items: Line[]; href: (l: Line) => string }) {
  return (
    <div className="ks-cards" data-fx="kids">
      {items.map((l) => (
        <Link key={l.id} href={href(l)} className="ks-card">
          <Pic img={l.image ? { ...l.image, alt: "" } : undefined} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 300px" />
          <span className="shade" aria-hidden="true" />
          <span className="txt">
            <small>{l.kicker}</small>
            <b>{l.nav}</b>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ---------------- Detail blocks ---------------- */

function Groups({ groups, level }: { groups: Group[]; level: "h3" | "h4" }) {
  const H = level;
  return (
    <div className={`ks-groups${groups.length === 1 ? " one" : ""}`}>
      {groups.map((g) => (
        <div key={g.title} data-fx="">
          <H className="ks-gt">{g.title}</H>
          <ul className={`ks-list${g.items.length > 6 && groups.length === 1 ? " cols" : ""}`}>
            {g.items.map((it) => (
              <li key={typeof it === "string" ? it : it.term}>
                {typeof it === "string" ? (
                  it
                ) : (
                  <>
                    <b>{it.term}</b> {it.text}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function KsTable({ cols, rows }: { cols: string[]; rows: string[][] }) {
  return (
    <div className="ks-table" data-fx="">
      <table>
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((cell, k) =>
                k === 0 ? (
                  <th key={k} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={k}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Steps in order, joined by a line and arrows (no numbers) */
export function KsFlow({ steps, dark = false }: { steps: Step[]; dark?: boolean }) {
  return (
    <ol className={`ks-flow${dark ? " dark" : ""}`} style={{ "--n": steps.length } as React.CSSProperties} data-fx="kids">
      {steps.map((s) => (
        <li key={s.title}>
          <span className="dot" aria-hidden="true" />
          <b>{s.title}</b>
          <span>{s.text}</span>
        </li>
      ))}
    </ol>
  );
}

function BlockBody({ b, level, t }: { b: Block; level: "h3" | "h4"; t: Shared }) {
  return (
    <>
      {b.stats && <KsStats items={b.stats} t={t} />}
      {b.pills && (
        <ul className="pills" data-fx="kids">
          {b.pills.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {b.table && <KsTable {...b.table} />}
      {b.groups && <Groups groups={b.groups} level={level} />}
      {b.points && (
        <div className="ks-points" data-fx="kids">
          {b.points.map((p) => (
            <div key={p.title}>
              <b>{p.title}</b>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      )}
      {b.flow && <KsFlow steps={b.flow} />}
      {b.note && (
        <aside className="ks-note on-dark" data-fx="">
          <span className="t-over">{b.note.label}</span>
          <p>
            <T v={b.note.text} label={t.pendingLabel} />
          </p>
        </aside>
      )}
    </>
  );
}

/** Services or divisions: photo held beside the detail while it scrolls */
export function KsRows({ items, t }: { items: Line[]; t: Shared }) {
  return (
    <div className="ks-rows">
      {items.map((l) => (
        <article key={l.id} id={l.id} className={`ks-row${l.wideImage ? " wide" : ""}`}>
          <div className="ks-row-media">
            <div className="ks-photo" data-fx="img">
              <Pic img={l.image} sizes={l.wideImage ? "(max-width: 1320px) 100vw, 1240px" : "(max-width: 900px) 100vw, 480px"} />
            </div>
          </div>
          <div className="ks-row-body">
            <span className="t-over">{l.kicker}</span>
            <h2 className="t-h2">{h(l.title)}</h2>
            {l.body && (
              <p className="t-lead" data-fx="">
                {l.body}
              </p>
            )}
            <BlockBody b={l} level="h3" t={t} />
            {l.more?.map((m) => (
              <div className="ks-more" key={m.title}>
                {m.title && <h3 className="t-h3">{h(m.title)}</h3>}
                {m.body && <p data-fx="">{m.body}</p>}
                <BlockBody b={m} level="h4" t={t} />
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

/** Quick links to each section of a long page */
export function KsJump({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  return (
    <nav className="ks-jump" aria-label={label} data-fx="kids">
      {items.map((j) => (
        <a key={j.id} href={`#${j.id}`}>
          {j.label}
        </a>
      ))}
    </nav>
  );
}

/** Operations photo mosaic: one tall photo and four smaller ones */
export function KsGallery({ items }: { items: { caption: string; image?: KImg }[] }) {
  return (
    <div className="ks-gallery">
      {items.map((g, k) => (
        <figure key={g.caption} className={k === 0 ? "tall" : undefined} data-fx="">
          <div className="ks-gallery-img" data-fx="img">
            <Pic img={g.image} sizes={k === 0 ? "(max-width: 900px) 100vw, 520px" : "(max-width: 900px) 50vw, 360px"} />
          </div>
          <figcaption>{g.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Projects hero: a navy wall of the real document scans drifting in columns, beside the title and the three record folders as cards */
export function KsWorkHero({
  over,
  title,
  lead,
  wall,
  docs,
}: {
  over: string;
  title: string;
  lead: string;
  wall: KImg[];
  docs: { id: string; over: string; label: string; count: number; image?: KImg }[];
}) {
  return (
    <section className="ks-whero">
      <div className="ks-whero-wall" aria-hidden="true">
        <div className="ks-whero-cols">
          {[0, 1, 2].map((c) => {
            const col = wall.filter((_, k) => k % 3 === c);
            return (
              <div key={c} className="ks-whero-col">
                {/* listed twice so the drift loops without a seam */}
                {[...col, ...col].map((im, k) => (
                  <span key={k} className="sheet">
                    <Image src={im.src} alt="" sizes="200px" />
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <div className="ks-whero-text">
        <span className="t-over">{over}</span>
        <h1 className="t-h1 ks-display">{h(title)}</h1>
        <p className="t-lead" data-fx="">
          {lead}
        </p>
        <nav className="ks-whero-docs" aria-label={over} data-fx="kids">
          {docs.map((d) => (
            <a key={d.id} href={`#${d.id}`}>
              <span className="thumb" aria-hidden="true">
                {d.image && <Image src={d.image.src} alt="" sizes="64px" />}
              </span>
              <span className="txt">
                <small>{d.over}</small>
                {d.label}
              </span>
              <b>{d.count}</b>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** A client's official logo; falls back to the name in text if no logo is on file */
function ClientLogo({ name, sizes }: { name: string; sizes: string }) {
  const logo = clientLogos[name];
  if (!logo) return <bdi className="ks-logo-name">{name}</bdi>;
  return <Image src={logo} alt={name} sizes={sizes} loading="eager" />;
}

/** Client logos as two auto-scrolling rows of white tiles, moving in opposite directions.
 *  Each row's list is rendered twice so the loop is seamless; the copy is hidden from screen readers. */
export function KsLogos({ names }: { names: string[] }) {
  const half = Math.ceil(names.length / 2);
  const rows = [names.slice(0, half), names.slice(half)];
  return (
    <div className="ks-marquee" data-fx="" dir="ltr">
      {rows.map((row, r) => (
        <div className="ks-marquee-row" key={r}>
          {[0, 1].map((copy) => (
            <ul className="ks-logos" key={copy} aria-hidden={copy === 1 || undefined}>
              {row.map((n) => (
                <li key={n}>
                  <ClientLogo name={n} sizes="200px" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Clients page: every client on its own card, logo above the name */
export function KsClientWall({ names }: { names: string[] }) {
  return (
    <ul className="ks-cwall" data-fx="kids">
      {names.map((n) => (
        <li key={n}>
          <span className="ks-cwall-logo">
            <ClientLogo name={n} sizes="180px" />
          </span>
          {clientLogos[n] && <bdi aria-hidden="true">{n}</bdi>}
        </li>
      ))}
    </ul>
  );
}

/** Home: one quiet row of client logos under the hero, scrolling on its own */
export function KsLogoStrip({ label, names }: { label: string; names: string[] }) {
  return (
    <section className="ks-strip" aria-label={label}>
      <div className="wrap">
        <p data-fx="">{label}</p>
      </div>
      <div className="ks-marquee" dir="ltr">
        <div className="ks-marquee-row">
          {[0, 1].map((copy) => (
            <ul className="ks-logos" key={copy} aria-hidden={copy === 1 || undefined}>
              {names.map((n) => (
                <li key={n}>
                  <ClientLogo name={n} sizes="160px" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Navy figures band that widens to the full page as it arrives (Motion.tsx) */
export function KsBand({ items, t }: { items: Figure[]; t: Shared }) {
  return (
    <section className="ks-band">
      <div className="wrap">
        <KsStats items={items} t={t} dark />
      </div>
    </section>
  );
}

/** Clients hero: a bento of cards, title, lead and the sectors served */
export function KsClientsHero({ over, title, lead, sectors }: { over: string; title: string; lead: string; sectors: { title: string; items: string[] } }) {
  return (
    <section className="ks-bhero">
      <div className="wrap ks-bento">
        <div className="ks-bento-title">
          <span className="t-over">{over}</span>
          <h1 className="t-h1 ks-display">{h(title)}</h1>
        </div>
        <div className="ks-bento-lead" data-fx="">
          <p className="t-lead">{lead}</p>
        </div>
        <div className="ks-bento-sectors on-dark" data-fx="">
          <h2>{sectors.title}</h2>
          <ul>
            {sectors.items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Compliance hero: white ledger page, every registration number on one navy record card */
export function KsRecordHero({
  over,
  title,
  lead,
  cols,
  rows,
  address,
  shareholder,
}: {
  over: string;
  title: string;
  lead: string;
  cols: string[];
  rows: string[][];
  address: { label: string; text: string };
  shareholder: { label: string; text: string };
}) {
  return (
    <section className="ks-rhero">
      <div className="wrap ks-rhero-in">
        <div className="ks-rhero-text">
          <span className="t-over">{over}</span>
          <h1 className="t-h1 ks-display">{h(title)}</h1>
          <p className="t-lead" data-fx="">
            {lead}
          </p>
        </div>
        <div className="ks-record" data-fx="">
          <div className="ks-record-top">
            <span>{cols[0]}</span>
            <span>{cols[1]}</span>
          </div>
          <dl>
            {rows.map(([name, num, by]) => (
              <div key={name}>
                <dt>
                  <b>{name}</b>
                  <small>{by}</small>
                </dt>
                <dd dir="ltr">{num}</dd>
              </div>
            ))}
          </dl>
          <p className="addr">
            <b>{address.label}</b>
            {address.text}
          </p>
          <p className="addr">
            <b>{shareholder.label}</b>
            {shareholder.text}
          </p>
        </div>
      </div>
    </section>
  );
}

/** A scanned document shown whole on a white card */
/* ---------------- Contact ---------------- */
const icon = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const IconForm = () => icon(<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>);
const IconMail = () => icon(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>);
const IconPhone = () => icon(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />);

export function KsContactCard({ contact, extraEmail, t }: { contact: Contact; extraEmail?: string; t: Shared }) {
  const rows: { key: string; href: string; icon: React.ReactNode; title: string; note: React.ReactNode }[] = [];
  if (contact.quoteForm) rows.push({ key: "quote", href: contact.quoteForm, icon: <IconForm />, title: t.requestQuote, note: t.onlineForm });
  contact.phones.forEach((p) => {
    if (typeof p === "string") rows.push({ key: p, href: `tel:${p.replace(/\s/g, "")}`, icon: <IconPhone />, title: t.phone, note: <span dir="ltr">{p}</span> });
  });
  [contact.email, extraEmail].forEach((e) => {
    if (typeof e === "string") rows.push({ key: e, href: `mailto:${e}`, icon: <IconMail />, title: t.email, note: e });
  });
  return (
    <div className="ccard" data-fx="kids">
      {rows.map((r) => (
        <A key={r.key} href={r.href}>
          <i aria-hidden="true">{r.icon}</i>
          <span>
            <b>{r.title}</b>
            <small>{r.note}</small>
          </span>
          <Arrow className="go" />
        </A>
      ))}
    </div>
  );
}

/** Contact hero: wide photo banner, then one card overlapping it with the title on one side and every way to reach us on the other */
export function KsContactHero({ over, title, lead, address, image, contact, extraEmail, t }: { over: string; title: string; lead: string; address: string; image: KImg; contact: Contact; extraEmail?: string; t: Shared }) {
  return (
    <section className="ks-kohero">
      <div className="ks-kohero-img" data-fx="img">
        <Pic img={image} sizes="100vw" priority />
      </div>
      <div className="wrap">
        <div className="ks-kohero-card">
          <div className="ks-kohero-text">
            <span className="t-over">{over}</span>
            <h1 className="t-h1 ks-display">{h(title)}</h1>
            <p className="t-lead" data-fx="">
              {lead}
            </p>
            <p className="addr" data-fx="">
              {address}
            </p>
          </div>
          <KsContactCard contact={contact} extraEmail={extraEmail} t={t} />
        </div>
      </div>
    </section>
  );
}
