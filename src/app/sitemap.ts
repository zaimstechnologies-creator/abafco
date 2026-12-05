import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";

// Local build only. Replace with the production origin when hosting is decided.
const ORIGIN = "http://localhost:3000";

const paths = [
  "",
  "/ksa",
  "/ksa/about",
  "/ksa/services",
  "/ksa/projects",
  "/ksa/capabilities",
  "/ksa/contact",
  "/iraq",
  "/iraq/about",
  "/iraq/services",
  "/iraq/reach",
  "/iraq/contact",
  "/uae",
  "/uae/about",
  "/uae/services",
  "/uae/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${ORIGIN}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${ORIGIN}/${l}${path}`])) },
    })),
  );
}
