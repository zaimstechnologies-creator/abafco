import Image, { type StaticImageData } from "next/image";
import { More } from "./ui";

type Item = {
  id: string;
  kicker?: string;
  title: string;
  body?: React.ReactNode;
  chips?: string[];
  image?: { src: string | StaticImageData; alt: string };
  href: string;
};

/** Service lines as a sticky index beside photo panels; the index follows the panel on screen (Motion.tsx) */
export function Story({ items, more }: { items: Item[]; more: string }) {
  return (
    <div className="story">
      <ul className="story-nav" aria-hidden="true">
        {items.map((s, k) => (
          <li key={s.id} className={k === 0 ? "on" : undefined}>
            {s.title}
          </li>
        ))}
        <i className="story-prog" />
      </ul>
      <div className="story-panels">
        {items.map((s) => (
          <article className="story-panel" key={s.id}>
            <div className="story-img" data-fx="img">
              {s.image && <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 900px) 100vw, 680px" />}
            </div>
            <div className="story-t">
              {s.kicker && <span className="story-kick">{s.kicker}</span>}
              <h3>{s.title}</h3>
              {s.body && <p>{s.body}</p>}
              {s.chips && (
                <ul>
                  {s.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
              <More href={s.href}>{more}</More>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
