import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import {
  DICTIONARIES,
  isValidLocale,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { buildAlternates, SITE_URL } from "@/lib/seo";
import { getArticleBySlug, getVenuesBySlugs } from "@/lib/queries";
import { EmbeddedVenueCard } from "@/components/EmbeddedVenueCard";
import { AdSlot } from "@/components/AdSlot";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const loc = locale as Locale;
  const article = await getArticleBySlug(slug, loc);
  if (!article) return {};

  const title = pickLocalized(article.title, loc);
  const description =
    pickLocalized(article.excerpt, loc) || pickLocalized(article.subtitle, loc);

  return {
    title: `${title} | pattaya25`,
    description,
    alternates: buildAlternates(
      loc,
      `/magazine/${article.slug}`,
      article.visible_locales
    ),
    openGraph: {
      title,
      description,
      type: "article",
      images: article.cover_image_url ? [article.cover_image_url] : [],
    },
  };
}

export default async function MagazineArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  const article = await getArticleBySlug(slug, loc);
  if (!article) notFound();

  const embeddedSlugs = article.body_blocks
    .filter(
      (b): b is Extract<typeof b, { type: "venue_embed" }> =>
        b.type === "venue_embed"
    )
    .map((b) => b.venue_slug);

  const venuesMap = await getVenuesBySlugs(embeddedSlugs, loc);

  const title = pickLocalized(article.title, loc);
  const subtitle = pickLocalized(article.subtitle, loc);
  const themeLabel = dict.themes[article.theme] ?? article.theme;
  const allowAds = article.show_ads !== false;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: pickLocalized(article.excerpt, loc) || subtitle,
    image: article.cover_image_url,
    author: { "@type": "Person", name: article.author_name },
    publisher: { "@type": "Organization", name: "pattaya25" },
    datePublished: article.published_at,
    mainEntityOfPage: `${SITE_URL}/${loc}/magazine/${article.slug}`,
  };

  return (
    <article className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* Editorial Article Header */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href={`/${loc}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {dict.nav.magazine}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-bold uppercase tracking-wider text-[#d94e34]">
              {themeLabel}
            </span>
            <span className="text-zinc-300">·</span>
            <span className="inline-flex items-center gap-1 text-zinc-500">
              <Clock className="h-3.5 w-3.5" />
              {article.read_time_minutes} {dict.sections.minRead}
            </span>
            <span className="text-zinc-300">·</span>
            <span className="text-zinc-600">{article.author_name}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              {subtitle}
            </p>
          )}

          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.cover_image_url}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Editorial Body with Embedded Venue Cards */}
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <div className="space-y-6">
          {article.body_blocks.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="pt-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
                >
                  {pickLocalized(block.content, loc)}
                </h2>
              );
            }

            if (block.type === "paragraph") {
              return (
                <p
                  key={index}
                  className="text-base leading-8 text-zinc-700 sm:text-lg"
                >
                  {pickLocalized(block.content, loc)}
                </p>
              );
            }

            if (block.type === "quote") {
              return (
                <blockquote
                  key={index}
                  className="my-8 rounded-2xl border-l-4 border-[#d94e34] bg-white px-6 py-5 text-lg font-medium italic leading-relaxed text-zinc-800 shadow-xs"
                >
                  “{pickLocalized(block.content, loc)}”
                </blockquote>
              );
            }

            if (block.type === "venue_embed") {
              const venue = venuesMap[block.venue_slug];
              if (!venue) return null;
              return (
                <EmbeddedVenueCard
                  key={index}
                  venue={venue}
                  locale={loc}
                  editorNote={block.editor_note}
                />
              );
            }

            return null;
          })}
        </div>

        {/* Smart AdSense Slot: automatically omitted on nightlife / show_ads=false articles */}
        {allowAds && <AdSlot slotId="pattaya25-article-bottom" />}
      </div>
    </article>
  );
}
