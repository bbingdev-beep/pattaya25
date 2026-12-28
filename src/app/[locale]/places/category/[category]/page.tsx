import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import {
  DICTIONARIES,
  isValidLocale,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { CATEGORY_PAGES, hasCategoryPage } from "@/lib/category-pages";
import { siteMediaUrl } from "@/lib/media";
import {
  POPULAR_POOL_VILLAS,
  POPULAR_POOL_VILLAS_PATH,
} from "@/lib/popular-pool-villas";
import { buildAlternates, SITE_URL } from "@/lib/seo";
import {
  getArticlesBySlugs,
  getAvailableCategories,
  getCategoryLocales,
  getPublishedVenuesPage,
  getVenueAreaCounts,
} from "@/lib/queries";
import { ArticleCard } from "@/components/ArticleCard";
import { Pagination } from "@/components/Pagination";
import { PlacesFilterBar } from "@/components/PlacesFilterBar";
import { VenueCard } from "@/components/VenueCard";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 12;

type PageProps = {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<{ page?: string }>;
};

function parsePage(value?: string): number {
  const n = Number(value ?? "1");
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isValidLocale(locale) || !hasCategoryPage(category)) return {};
  const loc = locale as Locale;
  const pageNo = parsePage((await searchParams).page);
  const copy = CATEGORY_PAGES[category].copy[loc];
  const path = `/places/category/${category}`;
  const [locales, { venues }] = await Promise.all([
    getCategoryLocales(category),
    getPublishedVenuesPage(loc, { category }, 1, 1),
  ]);
  const alternates = buildAlternates(loc, path, locales);
  const title = `${copy.title}${pageNo > 1 ? ` (${pageNo})` : ""} | pattaya25`;
  const cover = venues[0]?.cover_image_url;

  return {
    title,
    description: copy.description,
    // Venue counts differ per language, so later pages declare no alternates.
    alternates:
      pageNo > 1
        ? { canonical: `${alternates.canonical}?page=${pageNo}` }
        : alternates,
    openGraph: {
      title,
      description: copy.description,
      type: "website",
      images: cover ? [siteMediaUrl(cover)] : [],
    },
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { locale, category } = await params;
  if (!isValidLocale(locale) || !hasCategoryPage(category)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];
  const { copy: copies, articles: articleSlugs } = CATEGORY_PAGES[category];
  const copy = copies[loc];
  const requestedPage = parsePage((await searchParams).page);

  const [
    { venues, totalCount, page, totalPages },
    areaCounts,
    articles,
    availableCategories,
  ] = await Promise.all([
      getPublishedVenuesPage(loc, { category }, requestedPage, PAGE_SIZE),
      getVenueAreaCounts(loc, category),
      getArticlesBySlugs(articleSlugs, loc),
      getAvailableCategories(loc),
    ]);

  if (venues.length === 0) {
    // A page number past the end is a dead URL. An empty category is one with
    // no venues in this language (e.g. after switching language).
    if (requestedPage > 1) notFound();
    redirect(`/${loc}/places`);
  }

  const pageUrl = `${SITE_URL}/${loc}/places/category/${category}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "pattaya25", item: `${SITE_URL}/${loc}` },
        { name: dict.nav.places, item: `${SITE_URL}/${loc}/places` },
        { name: dict.categories[category], item: pageUrl },
      ].map((entry, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        ...entry,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: copy.title,
      numberOfItems: totalCount,
      itemListElement: venues.map((venue, idx) => ({
        "@type": "ListItem",
        position: (page - 1) * PAGE_SIZE + idx + 1,
        name: pickLocalized(venue.name, loc),
        url: `${SITE_URL}/${loc}/places/${venue.slug}`,
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Link
        href={`/${loc}/places`}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {dict.nav.places}
      </Link>

      <div className="mb-8 max-w-3xl">
        <h1 className="break-keep text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
          {copy.title}
        </h1>
        {page === 1 && (
          <p className="mt-4 whitespace-pre-line text-base leading-8 text-zinc-700">
            {copy.intro}
          </p>
        )}

        {loc === "ko" && category === "pool-villa" && (
          <Link
            href={`/${loc}${POPULAR_POOL_VILLAS_PATH}`}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#c03e26] underline underline-offset-4"
          >
            {POPULAR_POOL_VILLAS.title}
          </Link>
        )}

        {areaCounts.length > 1 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {areaCounts.map(({ area, count }) => (
              <Link
                key={area}
                href={`/${loc}/places?category=${category}&area=${area}`}
                className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-[#d94e34] hover:text-[#d94e34]"
              >
                {dict.areas[area] ?? area}{" "}
                <strong className="font-bold">{count}</strong>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Suspense fallback={null}>
        <PlacesFilterBar
          locale={loc}
          totalCount={totalCount}
          category={category}
          availableCategories={availableCategories}
        />
      </Suspense>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {venues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} locale={loc} />
        ))}
      </div>

      <Pagination
        locale={loc}
        basePath={`/${loc}/places/category/${category}`}
        currentPage={page}
        totalPages={totalPages}
        queryParams={{}}
      />

      {articles.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-zinc-900">
            {dict.sections.latestStories}
          </h2>
          <div className="grid auto-rows-fr gap-6 lg:grid-cols-2">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} locale={loc} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
