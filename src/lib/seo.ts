import { LOCALES, LOCALE_META, type Locale } from "./i18n";

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://pattaya25.com").replace(
    /\/$/,
    ""
  );

/** Shown when a link without its own photo is shared. */
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "pattaya25",
};

export function buildAlternates(
  locale: Locale,
  pathWithoutLocale: string,
  allowedLocales: readonly Locale[] = LOCALES
) {
  const cleanPath = pathWithoutLocale
    ? pathWithoutLocale.startsWith("/")
      ? pathWithoutLocale
      : `/${pathWithoutLocale}`
    : "";

  const languages: Record<string, string> = {};
  for (const loc of allowedLocales) {
    languages[LOCALE_META[loc].htmlLang] = `${SITE_URL}/${loc}${cleanPath}`;
  }

  const fallback = allowedLocales.includes("en") ? "en" : allowedLocales[0];
  if (fallback) {
    languages["x-default"] = `${SITE_URL}/${fallback}${cleanPath}`;
  }

  return {
    canonical: `${SITE_URL}/${locale}${cleanPath}`,
    languages,
  };
}
