import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DICTIONARIES,
  isValidLocale,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { categoryHref } from "@/lib/category-pages";
import { buildAlternates, OG_IMAGE } from "@/lib/seo";
import { getPublishedArticles, getPublishedVenues } from "@/lib/queries";
import { ArticleCard } from "@/components/ArticleCard";
import { SmartImage } from "@/components/SmartImage";
import { VenueCard } from "@/components/VenueCard";
import { notFound } from "next/navigation";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  return {
    title: `pattaya25 — ${dict.hero.titleLine1} ${dict.hero.titleLine2}`,
    description: dict.hero.subtitle,
    alternates: buildAlternates(loc, ""),
    openGraph: {
      title: `pattaya25 — ${dict.hero.titleLine1} ${dict.hero.titleLine2}`,
      description: dict.hero.subtitle,
      type: "website",
      images: [OG_IMAGE],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  const [articles, venues] = await Promise.all([
    getPublishedArticles(loc),
    getPublishedVenues(loc),
  ]);

  const featuredArticle = articles.find((a) => a.is_featured) ?? articles[0];
  const otherArticles = articles
    .filter((a) => a.id !== featuredArticle?.id)
    .slice(0, 4);
  const homeVenues = venues.slice(0, 9);

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="border-b border-zinc-200/80 bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d94e34]">
                {dict.hero.eyebrow}
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-[1.14] tracking-tight text-zinc-900 sm:text-5xl lg:text-[54px]">
                {dict.hero.titleLine1}
                <br />
                <span className="text-zinc-900">{dict.hero.titleLine2}</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                {dict.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {featuredArticle && (
                  <Link
                    href={`/${loc}/magazine/${featuredArticle.slug}`}
                    className="btn-coral inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    {dict.hero.ctaExplore}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <Link
                  href={`/${loc}/places`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-900"
                >
                  {dict.hero.ctaPlaces}
                </Link>
              </div>

              {/* Quick Category Pills */}
              <div className="mt-9 flex flex-wrap gap-2">
                {(
                  [
                    "korean-restaurant",
                    "pool-villa",
                    "thai-restaurant",
                    "seafood",
                    "japanese-restaurant",
                    "chinese-restaurant",
                    "restaurant",
                    "cafe",
                    "spa",
                    "beach-club",
                    "activity",
                    "rental",
                    "rooftop",
                    "nightlife",
                    "ktv",
                  ] as const
                )
                  .filter((cat) => venues.some((v) => v.category === cat))
                  .map((cat) => (
                  <Link
                    key={cat}
                    href={categoryHref(loc, cat)}
                    className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-[#d94e34] hover:text-[#d94e34]"
                  >
                    {dict.categories[cat]}
                  </Link>
                ))}
              </div>
            </div>

            {/* Hero Lead Story Card */}
            {featuredArticle && (
              <div className="lg:col-span-6">
                <Link
                  href={`/${loc}/magazine/${featuredArticle.slug}`}
                  className="editorial-card group block overflow-hidden rounded-2xl"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-zinc-100">
                    <SmartImage
                      src={featuredArticle.cover_image_url}
                      alt={pickLocalized(featuredArticle.title, loc)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 600px, 92vw"
                      priority
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#d94e34]">
                        {dict.themes[featuredArticle.theme] ??
                          featuredArticle.theme}
                      </span>
                      <span className="text-zinc-300">·</span>
                      <span className="text-zinc-500">
                        {featuredArticle.read_time_minutes}{" "}
                        {dict.sections.minRead}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold leading-snug text-zinc-900 transition-colors group-hover:text-[#d94e34] sm:text-2xl">
                      {pickLocalized(featuredArticle.title, loc)}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                      {pickLocalized(featuredArticle.excerpt, loc)}
                    </p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Latest Stories Strip */}
      {otherArticles.length > 0 && (
        <section className="border-b border-zinc-200/80 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  {dict.sections.latestStories}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {dict.sections.latestStoriesSub}
                </p>
              </div>
            </div>

            <div className="grid auto-rows-fr gap-6 lg:grid-cols-2">
              {otherArticles.map((article) => (
                <ArticleCard key={article.id} article={article} locale={loc} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curated Venues Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {dict.sections.featuredVenues}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              {dict.sections.featuredVenuesSub}
            </p>
          </div>
          <Link
            href={`/${loc}/places`}
            className="text-sm font-semibold text-[#d94e34] hover:underline"
          >
            {dict.sections.viewAll} →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeVenues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} locale={loc} />
          ))}
        </div>
      </section>

      {/* Partner Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-xs sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d94e34]">
                pattaya25 Partner Network
              </span>
              <h2 className="mt-2 text-2xl font-bold text-zinc-900 sm:text-3xl">
                {dict.sections.partnerBannerTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                {dict.sections.partnerBannerSub}
              </p>
            </div>
            <Link
              href={`/${loc}/partner`}
              className="btn-ink shrink-0 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              {dict.sections.partnerBannerCta} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
