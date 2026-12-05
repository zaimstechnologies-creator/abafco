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
};

export type Project = {
  id: string;
  segment: string;
  title: string;
  client: string;
  location: Text;
  status: Text;
  summary: string;
  listA: { title: string; items: string[] };
  listB: { title: string; items: string[] };
  image: Img;
};

export type Figure = { value: Text; label: string };

export type Intro = { kicker: string; title: string; body?: Text };

export type Meta = { title: string; description: string };

/** Page-level metadata, keyed by route segment ("" = region home) */
export type PageMeta<K extends string> = Record<K, Meta>;

export type Cta = { label: string; href: string };

export type HeroSlide = {
  kicker: string;
  title: string;
  body: string;
  image: Img;
  cta: Cta;
};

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

export type KsaContent = RegionBase<"home" | "about" | "services" | "projects" | "capabilities" | "contact"> & {
  hero: HeroSlide[];
  statement: { kicker: string; title: string; body: string };
  about: {
    intro: Intro;
    image: Img;
    points: string[];
    partner: { title: string; body: string };
    facts: Figure[];
  };
  services: { intro: Intro; items: Service[] };
  projects: { intro: Intro; segments: { title: string; body: string }[]; items: Project[] };
  recognition: {
    intro: Intro;
    certificate: { image: Img; caption: string };
    pendingSlots: string[];
  };
  capabilities: {
    intro: Intro;
    image: Img;
    pillars: { title: string; body: string }[];
    items: Service[];
  };
  contactImage: Img;
};

export type IraqContent = RegionBase<"home" | "about" | "services" | "reach" | "contact"> & {
  hero: { kicker: string; title: string; body: string; image: Img };
  about: {
    intro: Intro;
    vision: string;
    mission: string;
    values: string[];
    labels: { vision: string; mission: string; values: string };
  };
  services: { intro: Intro; items: Service[] };
  figures: { intro: Intro; items: Figure[] };
  reach: { intro: Intro; countries: string[]; note: string };
  /** From the 2026 company profile (PDF): client references and "Why ABAFCO" */
  clients: { intro: Intro; names: string[]; whyLabel: string; why: string[] };
};

export type UaeContent = RegionBase<"home" | "about" | "services" | "contact"> & {
  hero: { kicker: string; title: string; body: string; image: Img };
  about: { intro: Intro; image: Img; facts: Figure[] };
  services: { intro: Intro; image: Img; items: Service[] };
};

/** UI strings shared by all regions */
export type Shared = {
  langName: string;
  otherLangLabel: string;
  skip: string;
  menu: string;
  close: string;
  regionsLabel: string;
  regionNames: Record<"ksa" | "iraq" | "uae", string>;
  regionShort: Record<"ksa" | "iraq" | "uae", string>;
  requestQuote: string;
  whatsapp: string;
  email: string;
  phone: string;
  location: string;
  explore: string;
  viewAll: string;
  readMore: string;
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
  notFoundTitle: string;
  notFoundBody: string;
  selector: {
    title: string;
    subtitle: string;
    enter: string;
    /** Screen-reader description of the landing map */
    mapLabel: string;
    sectors: Record<"ksa" | "iraq" | "uae", string>;
    scrollCue: string;
  };
};
