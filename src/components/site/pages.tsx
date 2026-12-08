import type { Contact, Figure, Img, Intro, Service, Shared } from "@/content/types";
import { contactRows } from "./blocks";
import { A, Arrow, h, Over, Photo, T } from "./ui";
import "./pages.css";

/* Iraq inner pages: one hero design per page, content set in cards */

/** About: full-bleed photo with the title on it; the profile text sits on a card that overlaps the photo */
export function IqAboutHero({ intro, image, t }: { intro: Intro; image: Img; t: Shared }) {
  const body = typeof intro.body === "string" ? intro.body : null;
  const [first, ...rest] = body ? body.split(/(?<=[.؟!])\s+/) : [];
  return (
    <>
      <section className="pg-ahero on-dark">
        <div className="pg-ahero-img">
          <Photo img={image} sizes="100vw" priority />
        </div>
        <div className="wrap pg-ahero-in">
          <Over>{intro.kicker}</Over>
          <h1 className="t-display">{h(intro.title)}</h1>
        </div>
      </section>
      {intro.body && (
        <div className="wrap pg-ahero-card-wrap">
          <div className="pg-ahero-card" data-fx="">
            {body ? (
              <>
                <p className="pg-ahero-first">{first}</p>
                {rest.length > 0 && <p>{rest.join(" ")}</p>}
              </>
            ) : (
              <p>
                <T v={intro.body} label={t.pendingLabel} />
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Services: title and lead beside a mosaic of service photos; every service is one tap away */
export function IqServicesHero({ intro, items, t }: { intro: Intro; items: Service[]; t: Shared }) {
  const photos = items.filter((s): s is Service & { image: Img } => !!s.image).slice(0, 4);
  return (
    <section className="pg-shero">
      <div className="wrap pg-shero-in">
        <div className="pg-shero-text">
          <Over>{intro.kicker}</Over>
          <h1 className="t-h1">{h(intro.title)}</h1>
          {intro.body && (
            <p className="t-lead" data-fx="">
              <T v={intro.body} label={t.pendingLabel} />
            </p>
          )}
          <nav className="pg-shero-jump" aria-label={intro.kicker} data-fx="kids">
            {items.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
        </div>
        <div className="pg-shero-mosaic" aria-hidden="true">
          {photos.map((s) => (
            <a key={s.id} href={`#${s.id}`} tabIndex={-1} className="pg-tile">
              <Photo img={{ ...s.image, alt: "" }} sizes="(max-width: 900px) 50vw, 300px" priority />
              <span>{s.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

/** Reach: navy page, title on one side, a card per country on the other, joined by a route line */
export function IqReachHero({ intro, countries, note, t }: { intro: Intro; countries: string[]; note: string; t: Shared }) {
  return (
    <section className="pg-rhero on-dark">
      <div className="wrap pg-rhero-in">
        <div className="pg-rhero-text">
          <Over>{intro.kicker}</Over>
          <h1 className="t-h1">{h(intro.title)}</h1>
          {intro.body && (
            <p className="t-lead" data-fx="">
              <T v={intro.body} label={t.pendingLabel} />
            </p>
          )}
        </div>
        <ul className="pg-route" data-fx="kids">
          {countries.map((name) => (
            <li key={name}>
              <i>
                <IconPin />
              </i>
              <b>{name}</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap">
        <p className="pg-rhero-note" data-fx="">
          {note}
        </p>
      </div>
    </section>
  );
}

/** Figures as stat cards */
export function StatCards({ items, t }: { items: Figure[]; t: Shared }) {
  return (
    <dl className="pg-stats" data-fx="kids">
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

/** Contact: navy split, the text beside a stack of large contact cards */
export function IqContactHero({ intro, contact, t }: { intro: Intro; contact: Contact; t: Shared }) {
  return (
    <section className="pg-cthero on-dark">
      <div className="wrap pg-cthero-in">
        <div className="pg-cthero-text">
          <Over>{intro.kicker}</Over>
          <h1 className="t-h1">{h(intro.title)}</h1>
          {intro.body && (
            <p className="t-lead" data-fx="">
              <T v={intro.body} label={t.pendingLabel} />
            </p>
          )}
        </div>
        <div className="pg-ways" data-fx="kids">
          {contactRows(contact, t).map((r) => (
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
      </div>
    </section>
  );
}

/** Office card: address on a navy card beside a photo */
export function OfficeCard({ label, location, image, t }: { label: string; location: Contact["location"]; image: Img; t: Shared }) {
  return (
    <div className="pg-office">
      <div className="pg-office-card on-dark" data-fx="">
        <i aria-hidden="true">
          <IconPin />
        </i>
        <span className="t-over">{label}</span>
        <p>
          <T v={location} label={t.pendingLabel} />
        </p>
      </div>
      <div className="pg-office-img" data-fx="img">
        <Photo img={image} sizes="(max-width: 900px) 100vw, 760px" />
      </div>
    </div>
  );
}

/** A grid of short items (values, sectors) each on its own card */
export function ItemCards({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`pg-items${dark ? " dark" : ""}`} data-fx="kids">
      {items.map((v) => (
        <li key={v}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span>{v}</span>
        </li>
      ))}
    </ul>
  );
}
