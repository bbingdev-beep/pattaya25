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
  const isNightlife =
    article.theme === "nightlife" || article.theme === "tonight";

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
    <article
      data-nightlife-page={isNightlife ? "true" : undefined}
      className={`pb-20 ${
        isNightlife
          ? "min-h-screen bg-[#0b0a09] text-[#f5efe6] [background-image:radial-gradient(circle_at_12%_0%,rgba(180,35,58,0.16),transparent_42%),radial-gradient(circle_at_88%_10%,rgba(212,162,83,0.12),transparent_44%)]"
          : ""
      }`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Editorial Article Header */}
      <header
        className={
          isNightlife
            ? "border-b border-[#d4a253]/20 bg-[#12100e]/80 backdrop-blur-md"
            : "border-b border-zinc-200 bg-white"
        }
      >
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href={`/${loc}`}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              isNightlife
                ? "text-[#a89f91] hover:text-[#e5b96e]"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {dict.nav.magazine}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className={
                isNightlife
                  ? "rounded-full border border-[#d4a253]/45 bg-[#d4a253]/12 px-3 py-0.5 font-bold uppercase tracking-[0.14em] text-[#e5b96e]"
                  : "font-bold uppercase tracking-wider text-[#d94e34]"
              }
            >
              {themeLabel}
            </span>
            <span className={isNightlife ? "text-[#575048]" : "text-zinc-300"}>
              ·
            </span>
            <span
              className={`inline-flex items-center gap-1 ${
                isNightlife ? "text-[#a89f91]" : "text-zinc-500"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {article.read_time_minutes} {dict.sections.minRead}
            </span>
            <span className={isNightlife ? "text-[#575048]" : "text-zinc-300"}>
              ·
            </span>
            <span className={isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"}>
              {article.author_name}
            </span>
          </div>

          <h1
            className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl ${
              isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"
              }`}
            >
              {subtitle}
            </p>
          )}

          <div
            className={`mt-8 aspect-[16/9] overflow-hidden rounded-2xl border ${
              isNightlife
                ? "border-[#d4a253]/30 bg-[#141210] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
                : "border-zinc-200 bg-zinc-100"
            }`}
          >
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
                  className={`pt-4 text-2xl font-bold tracking-tight sm:text-3xl ${
                    isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                  }`}
                >
                  {pickLocalized(block.content, loc)}
                </h2>
              );
            }

            if (block.type === "paragraph") {
              return (
                <p
                  key={index}
                  className={`whitespace-pre-line text-base leading-8 sm:text-lg ${
                    isNightlife ? "text-[#d5cdc1]" : "text-zinc-700"
                  }`}
                >
                  {pickLocalized(block.content, loc)}
                </p>
              );
            }

            if (block.type === "quote") {
              return (
                <blockquote
                  key={index}
                  className={
                    isNightlife
                      ? "my-8 rounded-2xl border-l-4 border-[#d4a253] bg-[#161310] px-6 py-5 text-lg font-medium italic leading-relaxed text-[#f5efe6]"
                      : "my-8 rounded-2xl border-l-4 border-[#d94e34] bg-white px-6 py-5 text-lg font-medium italic leading-relaxed text-zinc-800 shadow-xs"
                  }
                >
                  “{pickLocalized(block.content, loc)}”
                </blockquote>
              );
            }

            if (block.type === "image") {
              const caption = pickLocalized(block.caption, loc);
              return (
                <figure key={index} className="my-8">
                  <div
                    className={`overflow-hidden rounded-2xl border ${
                      isNightlife
                        ? "border-[#d4a253]/25 bg-[#141210]"
                        : "border-zinc-200 bg-zinc-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.url}
                      alt={caption || title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  {caption && (
                    <figcaption
                      className={`mt-2.5 text-center text-xs ${
                        isNightlife ? "text-[#a89f91]" : "text-zinc-500"
                      }`}
                    >
                      {caption}
                    </figcaption>
                  )}
                </figure>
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
                  darkNeon={isNightlife}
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
