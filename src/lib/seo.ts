import { LOCALES, LOCALE_META, type Locale } from "./i18n";

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://pattaya25.com").replace(
    /\/$/,
    ""
  );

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
