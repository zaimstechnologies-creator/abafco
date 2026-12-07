import { type IraqContent, type Service, type Shared } from "@/content/types";
import { Btn, Checks, h, num, Photo, T } from "./ui";

/* ---------------- Services page: one row per service, photo alternating sides ---------------- */
export function ServiceRows({ items, cta, t, start = 0 }: { items: Service[]; cta: { href: string; label: string }; t: Shared; start?: number }) {
  return (
    <div className="rows">
      {items.map((s, i) => (
        <article className={`srow${s.image ? "" : " solo"}`} id={s.id} key={s.id}>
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
          <ServiceDetail s={s} />
        </article>
      ))}
    </div>
  );
}

/* Full-width detail under a service row: the profile's extra paragraphs, table, photo cards, lists, note and photos */
function ServiceDetail({ s }: { s: Service }) {
  if (!s.paragraphs && !s.table && !s.cards && !s.groups && !s.note && !s.gallery) return null;
  return (
    <div className="sdetail">
      {s.paragraphs && (
        <div className="sdetail-text" data-fx="">
          {s.paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      )}
      {s.cards && (
        <ul className="scards" data-fx="kids">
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
        <div className="stable" data-fx="">
          <h3>{s.table.title}</h3>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  {s.table.cols.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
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
            <div key={g.title} data-fx="">
              <h3>{g.title}</h3>
              <ul className="checks">
                {g.items.map((it) => (
                  <li key={typeof it === "string" ? it : it.term}>
                    <span>
                      {typeof it === "string" ? (
                        it
                      ) : (
                        <>
                          <b>{it.term}:</b> {it.text}
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {s.note && (
        <p className="snote" data-fx="">
          {s.note}
        </p>
      )}
      {s.gallery && (
        <ul className="sgallery" data-fx="kids">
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
