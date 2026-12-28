import { notFound } from "next/navigation";
import {
  isValidLocale,
  LOCALE_META,
  LOCALES,
  type Locale,
} from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RootDocument, siteMetadata } from "@/components/RootDocument";

export const metadata = siteMetadata;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <RootDocument lang={LOCALE_META[locale as Locale].htmlLang}>
      <div className="flex min-h-screen flex-col">
        <Navbar locale={locale as Locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale as Locale} />
      </div>
    </RootDocument>
  );
}
