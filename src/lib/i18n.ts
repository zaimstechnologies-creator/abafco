export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const regions = ["ksa", "iraq", "uae"] as const;
export type Region = (typeof regions)[number];

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Same path in the other language: /en/ksa/about -> /ar/ksa/about */
export function swapLocale(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  if (parts[1] && hasLocale(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

/** hreflang alternates for generateMetadata. `path` excludes the locale, e.g. "/ksa/about". */
export function alternates(locale: Locale, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      en: `/en${path}`,
      ar: `/ar${path}`,
      "x-default": `/en${path}`,
    },
  };
}
