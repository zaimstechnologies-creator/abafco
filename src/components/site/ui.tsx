import Image from "next/image";
import Link from "next/link";
import { isPending, type Img, type Text } from "@/content/types";

/** Arrow used in buttons and links (mirrored in RTL by CSS) */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** A link that opens external URLs as plain anchors (new tab for http) and internal ones with next/link */
export function A({ href, className, children, ...rest }: { href: string; className?: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  if (isExternal(href)) {
    const blank = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a href={href} className={className} {...blank} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

type BtnVariant = "primary" | "accent" | "outline" | "ghost-light";

export function Btn({ href, variant = "primary", arrow = false, fx = false, children }: { href: string; variant?: BtnVariant; arrow?: boolean; fx?: boolean; children: React.ReactNode }) {
  return (
    <A href={href} className={`btn btn-${variant}`} {...(fx ? { "data-fx": "" } : {})}>
      {children}
      {arrow && <Arrow />}
    </A>
  );
}

/** Text link with a growing underline */
export function More({ href, children, fx = false }: { href: string; children: React.ReactNode; fx?: boolean }) {
  return (
    <A href={href} className="link" {...(fx ? { "data-fx": "" } : {})}>
      <span>{children}</span>
      <Arrow />
    </A>
  );
}

/** A content value; unconfirmed values show as a dashed "pending" marker, never invented text */
export function T({ v, label }: { v: Text; label: string }) {
  if (!isPending(v)) return <>{v}</>;
  return (
    <span className="pending" title={label}>
      {label}: {v.hint}
    </span>
  );
}

export function Over({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`t-over ${className}`}>{children}</span>;
}

/** Headline text without a closing full stop (headings in this design carry none) */
export const h = (s: string) => s.replace(/[.。]\s*$/, "");

/** Section heading: overline, H2 and optional lead */
export function Head({ over, title, lead, pendingLabel }: { over: string; title: string; lead?: Text; pendingLabel: string }) {
  return (
    <div className="head">
      <Over>{over}</Over>
      <h2 className="t-h2">{h(title)}</h2>
      {lead && (
        <p className="t-lead" data-fx="">
          <T v={lead} label={pendingLabel} />
        </p>
      )}
    </div>
  );
}

/** Photo filling its positioned parent */
export function Photo({ img, sizes, priority = false, className }: { img: Img; sizes: string; priority?: boolean; className?: string }) {
  return <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className={className} />;
}

export function Checks({ items, pendingLabel, fx = true }: { items: Text[]; pendingLabel: string; fx?: boolean }) {
  return (
    <ul className="checks" {...(fx ? { "data-fx": "kids" } : {})}>
      {items.map((it, i) => (
        <li key={i}>
          <span>
            <T v={it} label={pendingLabel} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export const num = (i: number) => String(i + 1).padStart(2, "0");
