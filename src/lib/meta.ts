import type { Metadata } from "next";
import type { Meta } from "@/content/types";
import { alternates, type Locale } from "./i18n";

/** Page metadata with hreflang alternates. `path` excludes the locale, e.g. "/ksa/about". */
export function pageMeta(lang: Locale, meta: Meta, path: string, image?: string): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    alternates: alternates(lang, path),
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: lang === "ar" ? "ar_SA" : "en_US",
      type: "website",
      ...(image ? { images: [{ url: image, width: 2560, height: 1440 }] } : {}),
    },
  };
}
