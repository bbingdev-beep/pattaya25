import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DICTIONARIES, isValidLocale, type Locale } from "@/lib/i18n";
import { getPublishedArticles } from "@/lib/queries";
import { buildAlternates } from "@/lib/seo";
import { ArticleCard } from "@/components/ArticleCard";
import { LoadMoreGrid } from "@/components/LoadMoreGrid";

export const revalidate = 600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title: `${DICTIONARIES[locale as Locale].nav.magazine} | pattaya25`,
    alternates: buildAlternates(locale as Locale, "/magazine"),
  };
}

export default async function MagazineListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];
  const articles = await getPublishedArticles(loc);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d94e34]">
          pattaya25 Magazine
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          {dict.nav.magazine}
        </h1>
      </div>
      {articles.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          {dict.filters.noResults}
        </div>
      ) : (
        <LoadMoreGrid label={dict.sections.loadMore}>
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} locale={loc} />
          ))}
        </LoadMoreGrid>
      )}
    </div>
  );
}
