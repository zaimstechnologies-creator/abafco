import { type IraqContent, type Service, type Shared } from "@/content/types";
import { Btn, Checks, h, num, Photo, T } from "./ui";

/* ---------------- Services page: one row per service, photo alternating sides ---------------- */
export function ServiceRows({ items, cta, t, start = 0 }: { items: Service[]; cta: { href: string; label: string }; t: Shared; start?: number }) {
  return (
    <div className="rows">
      {items.map((s, i) => (
        <article className="srow" id={s.id} key={s.id}>
          {s.image && (
            <div className="photo" data-fx="img">
              <Photo img={s.image} sizes="(max-width: 900px) 100vw, 600px" />
            </div>
          )}
          <div>
            <span className="num" data-fx="">
              {num(start + i)}
            </span>
            <h2 className="t-h2">{h(s.title)}</h2>
            <p className="t-lead" data-fx="">
              <T v={s.summary} label={t.pendingLabel} />
            </p>
            {s.scope && <Checks items={s.scope} pendingLabel={t.pendingLabel} />}
            <div data-fx="">
              <Btn href={cta.href} variant="primary" arrow>
                {cta.label}
              </Btn>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------------- Services without photos: text cards with scope ---------------- */
export function TextCards({ items, t, start = 0 }: { items: Service[]; t: Shared; start?: number }) {
  return (
    <div className="tcards">
      {items.map((s, i) => (
        <article className="tcard" id={s.id} data-fx="" key={s.id}>
          <span className="num">{num(start + i)}</span>
          <h3 className="t-h3">{s.title}</h3>
          <p>
            <T v={s.summary} label={t.pendingLabel} />
          </p>
          {s.scope && <Checks items={s.scope} pendingLabel={t.pendingLabel} fx={false} />}
        </article>
      ))}
    </div>
  );
}

/* ---------------- Client names ---------------- */
export function Names({ names }: { names: string[] }) {
  return (
    <ul className="names" data-fx="kids">
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  );
}


/* ---------------- Vision and mission (Iraq) ---------------- */
export function VisionMission({ about }: { about: IraqContent["about"] }) {
  return (
    <div className="vm" data-fx="kids">
      <div className="navy">
        <h3>{about.labels.vision}</h3>
        <p>{about.vision}</p>
      </div>
      <div>
        <h3>{about.labels.mission}</h3>
        <p>{about.mission}</p>
      </div>
    </div>
  );
}
