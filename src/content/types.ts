import type { StaticImageData } from "next/image";
/**
 * Content model. Every factual string that is not verified by the owner or the
 * old site (docs/content-inventory.md) must be a `Pending` value, which renders
 * as a visibly marked placeholder. Search the codebase for `pending(` to list them.
 */
export type Pending = { pending: true; hint: string };
export type Text = string | Pending;

export const pending = (hint: string): Pending => ({ pending: true, hint });
export const isPending = (v: unknown): v is Pending =>
  typeof v === "object" && v !== null && (v as Pending).pending === true;

export type Img = {
  src: string;
  /** Describes the scene. Every AI image is labelled illustrative where it is used. */
  alt: string;
};

export type NavItem = { href: string; label: string };

export type Contact = {
  location: Text;
  email: Text;
  phones: Text[];
  /** Digits only, international format, for wa.me links */
  whatsapp?: string;
  quoteForm?: string;
};

export type Service = {
  id: string;
  title: string;
  summary: Text;
  scope?: Text[];
  applications?: Text[];
  note?: string;
  image?: Img;
  /** Detail from the company profile: titled lists, a table, photo cards and extra photos */
  paragraphs?: string[];
  groups?: { title: string; items: Item[] }[];
  table?: { title: string; cols: string[]; rows: string[][] };
  cards?: { title: string; text: string; image: Img }[];
  gallery?: Img[];
};

export type Figure = { value: Text; label: string };

export type Intro = { kicker: string; title: string; body?: Text };

export type Meta = { title: string; description: string };

/** Page-level metadata, keyed by route segment ("" = region home) */
export type PageMeta<K extends string> = Record<K, Meta>;

export type Cta = { label: string; href: string };

/** Pieces every regional site has */
export type RegionBase<K extends string> = {
  name: string;
  tagline: string;
  meta: PageMeta<K>;
  nav: NavItem[];
  contact: Contact;
  contactIntro: Intro;
  footerNote: string;
};

/* ---------- KSA site blocks (content from the 2026 KSA company profile PDF) ---------- */
export type KImg = { src: StaticImageData; alt: string };
/** One scanned document (contract, purchase order, certificate); details only as read on the scan */
export type TrackDoc = { kind: string; issuer: string; title: string; text?: string; items?: string[]; rows: [string, string][]; image: KImg };
export type Item = string | { term: string; text: string };
export type Group = { title: string; items: Item[] };
export type Step = { title: string; text: string };

/** Detail blocks a service or division can carry */
export type Block = {
  title?: string;
  body?: string;
  groups?: Group[];
  table?: { cols: string[]; rows: string[][] };
  points?: Step[];
  flow?: Step[];
  pills?: string[];
  stats?: Figure[];
  note?: { label: string; text: Text };
};
/** One service or division: photo, heading, intro and any of the detail blocks */
export type Line = Block & { id: string; nav: string; kicker: string; title: string; image?: KImg; wideImage?: boolean; more?: Block[] };

export type IraqContent = RegionBase<"home" | "about" | "services" | "reach" | "contact"> & {
  hero: { kicker: string; title: string; body: string; image: Img };
  /** Home hero: office city, the two buttons, and a short descriptor per featured service id */
  place: string;
  heroCtas: { services: string; contact: string };
  heroServices: Record<string, string>;
  about: {
    intro: Intro;
    vision: string;
    mission: string;
    values: string[];
    labels: { vision: string; mission: string; values: string };
    image: Img;
  };
  /** `more`: the profile's second services paragraph, shown above the rows */
  services: { intro: Intro; more: string; items: Service[] };
  figures: { intro: Intro; items: Figure[] };
  reach: { intro: Intro; countries: string[]; note: string };
  /** From the 2026 company profile (PDF): client references */
  clients: { intro: Intro; names: string[] };
};

/** UI strings shared by all regions */
export type Shared = {
  langName: string;
  otherLangLabel: string;
  skip: string;
  menu: string;
  close: string;
  regionsLabel: string;
  regionNames: Record<"ksa" | "iraq", string>;
  regionShort: Record<"ksa" | "iraq", string>;
  requestQuote: string;
  whatsapp: string;
  email: string;
  phone: string;
  location: string;
  explore: string;
  viewAll: string;
  readMore: string;
  moreDetails: string;
  pendingLabel: string;
  illustrative: string;
  imageryNote: string;
  rights: string;
  companyName: string;
  backToRegions: string;
  scope: string;
  applications: string;
  client: string;
  status: string;
  segment: string;
  serviceLine: string;
  /** KSA hero slideshow controls */
  pause: string;
  play: string;
  previous: string;
  next: string;
  of: string;
  serviceLines: string;
  onlineForm: string;
  company: string;
  /** Contact page enquiry form; sending opens WhatsApp with the message filled in */
  enquiry: {
    over: string;
    title: string;
    body: string;
    name: string;
    summary: string;
    send: string;
    heading: string;
  };
  notFoundTitle: string;
  notFoundBody: string;
  selector: {
    title: string;
    subtitle: string;
    enter: string;
    /** Screen-reader description of the landing map */
    mapLabel: string;
    sectors: Record<"ksa" | "iraq", string>;
    scrollCue: string;
  };
};
