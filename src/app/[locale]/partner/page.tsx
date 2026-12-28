import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DICTIONARIES, isValidLocale, type Locale } from "@/lib/i18n";
import { PartnerApplicationForm } from "@/components/PartnerApplicationForm";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = DICTIONARIES[locale as Locale];
  return {
    title: `${dict.partner.title} | pattaya25`,
    description: dict.partner.subtitle,
    alternates: buildAlternates(locale as Locale, "/partner"),
  };
}

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d94e34]">
          {dict.partner.eyebrow}
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          {dict.partner.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          {dict.partner.subtitle}
        </p>
      </div>

      <PartnerApplicationForm locale={loc} />
    </div>
  );
}
