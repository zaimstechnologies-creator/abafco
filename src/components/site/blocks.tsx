import Image from "next/image";
import Link from "next/link";
import { isPending, type Contact, type Figure, type Img, type Intro, type Service, type Shared } from "@/content/types";
import { images } from "@/components/assets/images";
import { A, Arrow, Btn, h, Over, Photo, T, num } from "./ui";

/* ---------------- Service cards (photo, number, title, summary) ---------------- */
export function ServiceCards({ items, href, t }: { items: Service[]; href: (s: Service) => string; t: Shared }) {
  return (
    <div className="cards">
      {items.map((s, i) => (
        <Link className="card" data-fx="" href={href(s)} key={s.id}>
          {s.image && (
            <div className="img">
              <Photo img={{ ...s.image, alt: "" }} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px" />
            </div>
          )}
          <div className="body">
            <span className="num">{num(i)}</span>
            <h3 className="t-h3">{s.title}</h3>
            <p className="t-small">
              <T v={s.summary} label={t.pendingLabel} />
            </p>
          </div>
          <div className="more">
            <span className="link">
              <span>{t.readMore}</span>
              <Arrow />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* ---------------- Contact actions (quote form, WhatsApp, email, phone) ---------------- */
function actions(contact: Contact, t: Shared) {
  const list: { href: string; label: React.ReactNode; key: string }[] = [];
  if (contact.quoteForm) list.push({ key: "quote", href: contact.quoteForm, label: t.requestQuote });
  if (contact.whatsapp) list.push({ key: "wa", href: `https://wa.me/${contact.whatsapp}`, label: t.whatsapp });
  if (!isPending(contact.email)) list.push({ key: "email", href: `mailto:${contact.email}`, label: contact.email });
  const phone = contact.phones.find((p): p is string => !isPending(p));
  if (phone) list.push({ key: "phone", href: `tel:${phone.replace(/\s/g, "")}`, label: <span dir="ltr">{phone}</span> });
  return list.slice(0, 3);
}

/* ---------------- Quote banner ---------------- */
export function Cta({ intro, contact, t }: { intro: Intro; contact: Contact; t: Shared }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta on-dark" data-fx="">
          <Image className="cta-logo" src={images.brand.abafcoLogo} alt="" aria-hidden="true" sizes="420px" />
          <div>
            <span className="t-over">{intro.kicker}</span>
            <h2 className="t-h2" style={{ marginTop: "1rem" }}>
              {h(intro.title)}
            </h2>
            {intro.body && (
              <p style={{ marginTop: "1rem" }}>
                <T v={intro.body} label={t.pendingLabel} />
              </p>
            )}
          </div>
          <div className="actions">
            {actions(contact, t).map((a, i) => (
              <A key={a.key} href={a.href} className={`btn ${i === 0 ? "btn-accent" : "btn-ghost-light"}`}>
                {a.label}
              </A>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Facts ---------------- */
export function Facts({ items, t, four = false, fx = true }: { items: Figure[]; t: Shared; four?: boolean; fx?: boolean }) {
  return (
    <dl className={`facts${four ? " four" : ""}`} style={four ? ({ "--n": items.length } as React.CSSProperties) : undefined} {...(fx ? { "data-fx": "kids" } : {})}>
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            <T v={f.value} label={t.pendingLabel} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------- Inner-page heroes ---------------- */

/** About: title beside the lead, wide photo below */
export function HeroAbout({ intro, image, t }: { intro: Intro; image: Img; t: Shared }) {
  return (
    <section className="ph-about">
      <div className="wrap">
        <div className="row">
          <div>
            <Over>{intro.kicker}</Over>
            <h1 className="t-h1">{h(intro.title)}</h1>
          </div>
          {intro.body && (
            <p className="t-lead" data-fx="">
              <T v={intro.body} label={t.pendingLabel} />
            </p>
          )}
        </div>
        <div className="wide" data-fx="img">
          <Photo img={image} sizes="(max-width: 1320px) 100vw, 1240px" priority />
        </div>
      </div>
    </section>
  );
}

/** Services: centred title with quick links to each service */
export function HeroServices({ intro, jump, t }: { intro: Intro; jump: { id: string; label: string }[]; t: Shared }) {
  return (
    <section className="ph-services">
      <div className="wrap">
        <Over>{intro.kicker}</Over>
        <h1 className="t-h1">{h(intro.title)}</h1>
        {intro.body && (
          <p className="t-lead" data-fx="">
            <T v={intro.body} label={t.pendingLabel} />
          </p>
        )}
        <div className="jump" data-fx="kids">
          {jump.map((j) => (
            <a key={j.id} href={`#${j.id}`}>
              {j.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Dark band: title, lead and a row of columns as its base (projects, reach) */
export function HeroDark({ intro, t, children }: { intro: Intro; t: Shared; children: React.ReactNode }) {
  return (
    <section className="ph-projects on-dark">
      <div className="wrap">
        <Over>{intro.kicker}</Over>
        <h1 className="t-h1">{h(intro.title)}</h1>
        {intro.body && (
          <p className="t-lead" data-fx="">
            <T v={intro.body} label={t.pendingLabel} />
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Contact: every way to reach the team in one card */
export function HeroContact({ intro, contact, t }: { intro: Intro; contact: Contact; t: Shared }) {
  const rows: { key: string; href: string; icon: React.ReactNode; title: string; note: React.ReactNode }[] = [];
  if (contact.quoteForm) rows.push({ key: "quote", href: contact.quoteForm, icon: <IconForm />, title: t.requestQuote, note: t.onlineForm });
  if (contact.whatsapp)
    rows.push({ key: "wa", href: `https://wa.me/${contact.whatsapp}`, icon: <IconChat />, title: t.whatsapp, note: <span dir="ltr">+{contact.whatsapp.replace(/^(\d{3})(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4")}</span> });
  if (!isPending(contact.email)) rows.push({ key: "email", href: `mailto:${contact.email}`, icon: <IconMail />, title: t.email, note: contact.email });
  contact.phones.forEach((p, i) => {
    if (!isPending(p)) rows.push({ key: `phone${i}`, href: `tel:${p.replace(/\s/g, "")}`, icon: <IconPhone />, title: t.phone, note: <span dir="ltr">{p}</span> });
  });
  return (
    <section className="ph-contact">
      <div className="wrap">
        <div className="row">
          <div>
            <Over>{intro.kicker}</Over>
            <h1 className="t-h1">{h(intro.title)}</h1>
            {intro.body && (
              <p className="t-lead" data-fx="" style={{ marginTop: "1.25rem" }}>
                <T v={intro.body} label={t.pendingLabel} />
              </p>
            )}
            <p className="t-small" data-fx="" style={{ marginTop: "1.5rem" }}>
              <T v={contact.location} label={t.pendingLabel} />
            </p>
          </div>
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
        </div>
      </div>
    </section>
  );
}

/* Small line icons for the contact card */
const icon = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);
const IconForm = () => icon(<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>);
const IconChat = () => icon(<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" />);
const IconMail = () => icon(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>);
const IconPhone = () => icon(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />);

/* ---------------- Section wrappers ---------------- */
export function Section({ tone, id, children }: { tone?: "surface" | "dark"; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`section${tone ? ` ${tone}` : ""}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function HeadRow({ over, title, action }: { over: string; title: string; action?: { href: string; label: string } }) {
  return (
    <div className="head-row">
      <div className="head">
        <Over>{over}</Over>
        <h2 className="t-h2">{h(title)}</h2>
      </div>
      {action && (
        <Btn href={action.href} variant="outline" fx>
          {action.label}
        </Btn>
      )}
    </div>
  );
}
