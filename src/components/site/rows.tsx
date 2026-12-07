import Image from "next/image";
import { type IraqContent, type Service, type Shared } from "@/content/types";
import { clientLogos } from "@/components/assets/images/ksa/clients";
import { Checks, num, T } from "./ui";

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

/* ---------------- Iraq client logos ---------------- */
export function Names({ names }: { names: string[] }) {
  return (
    <ul className="names" data-fx="kids">
      {names.map((n) => (
        <li key={n}>
          {clientLogos[n] ? (
            <Image src={clientLogos[n]} alt={n} sizes="(max-width: 520px) 40vw, (max-width: 1000px) 28vw, 180px" />
          ) : (
            <bdi>{n}</bdi>
          )}
        </li>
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
