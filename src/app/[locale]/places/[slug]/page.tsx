import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Tag,
} from "lucide-react";
import {
  DICTIONARIES,
  isValidLocale,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { categoryHref } from "@/lib/category-pages";
import { siteMediaUrl } from "@/lib/media";
import { buildAlternates, SITE_URL } from "@/lib/seo";
import { VENUE_MODE_COPY } from "@/lib/venue-ui-copy";
import { getArticlesForVenue, getVenueBySlug } from "@/lib/queries";
import { BookingConciergeBox } from "@/components/BookingConciergeBox";
import { DirectPromoSidebarBox } from "@/components/DirectPromoSidebarBox";
import { ArticleCard } from "@/components/ArticleCard";
import { VenuePhotoGallery } from "@/components/VenuePhotoGallery";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const loc = locale as Locale;
  const venue = await getVenueBySlug(slug, loc);
  if (!venue) return {};

  const name = pickLocalized(venue.name, loc);
  // Taglines repeat across similar venues, so lead into the venue's own text.
  const description = [
    pickLocalized(venue.tagline, loc),
    pickLocalized(venue.description, loc),
  ]
    .filter(Boolean)
    .join(" · ")
    .slice(0, 160);
  const city = { ko: "파타야", en: "Pattaya", th: "พัทยา", ja: "パタヤ", zh: "芭提雅" }[loc];
  const category = DICTIONARIES[loc].categories[venue.category];
  const title = `${name} — ${city} ${category ?? ""}`.trim();

  return {
    title: `${title} | pattaya25`,
    description,
    alternates: buildAlternates(
      loc,
      `/places/${venue.slug}`,
      venue.visible_locales
    ),
    openGraph: {
      title: `${title} | pattaya25`,
      description,
      images: venue.cover_image_url
        ? [siteMediaUrl(venue.cover_image_url)]
        : [],
    },
  };
}

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];
  const copy = VENUE_MODE_COPY[loc];

  const venue = await getVenueBySlug(slug, loc);
  if (!venue) notFound();

  const relatedArticles = await getArticlesForVenue(venue.id, loc);

  const name = pickLocalized(venue.name, loc);
  const tagline = pickLocalized(venue.tagline, loc);
  const description = pickLocalized(venue.description, loc);
  const isDirectPromo = venue.booking_mode === "direct_promo";
  const highlights = venue.highlights ?? [];

  const venueJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    description,
    image: venue.cover_image_url && siteMediaUrl(venue.cover_image_url),
    address: venue.address,
    openingHours: venue.opening_hours,
    url: `${SITE_URL}/${loc}/places/${venue.slug}`,
    ...(isDirectPromo && venue.phone ? { telephone: venue.phone } : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueJsonLd) }}
      />
      <Link
        href={`/${loc}/places`}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {dict.nav.places}
      </Link>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Original Wide Editorial Venue Layout */}
        <div className="min-w-0 space-y-8 lg:col-span-7 xl:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <VenuePhotoGallery
              coverImageUrl={venue.cover_image_url}
              galleryUrls={venue.gallery_urls}
              venueName={name}
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Link
                  href={categoryHref(loc, venue.category)}
                  className="font-bold uppercase tracking-wider text-[#d94e34] hover:underline"
                >
                  {dict.categories[venue.category] ?? venue.category}
                </Link>
                <span className="text-zinc-300">·</span>
                <span className="font-medium text-zinc-600">
                  {dict.areas[venue.area] ?? venue.area}
                </span>
              </div>

              <h1 className="mt-2 break-words text-2xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                {name}
              </h1>
              <p className="mt-2 break-words text-sm font-medium text-zinc-600 sm:text-base">
                {tagline}
              </p>

              {/* Info Grid */}
              <div
                className={`mt-6 grid gap-3 border-y border-zinc-100 py-5 ${
                  venue.price_range ? "sm:grid-cols-3" : "sm:grid-cols-2"
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-[#d94e34]" />
                    {dict.venue.openingHours}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                    {venue.opening_hours}
                  </p>
                </div>

                {venue.price_range && (
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                      <Tag className="h-3.5 w-3.5 text-[#d94e34]" />
                      {dict.venue.priceRange}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                      {venue.price_range}
                    </p>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-[#d94e34]" />
                    {dict.venue.address}
                  </div>
                  {venue.google_maps_url ? (
                    <a
                      href={venue.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-[#d94e34] hover:underline"
                    >
                      {dict.venue.openInMaps}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm text-zinc-800">
                      {venue.address}
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-6 whitespace-pre-line break-words text-sm leading-7 text-zinc-700 sm:text-base sm:leading-8">
                {description}
              </p>
              <p className="mt-4 break-words text-xs text-zinc-500">{venue.address}</p>

              {/* Signature Highlights if present (especially useful for direct_promo venues) */}
              {highlights.length > 0 && (
                <div className="mt-6 border-t border-zinc-100 pt-6">
                  <h2 className="text-sm font-bold text-zinc-900">
                    {copy.signatureMenuTitle}
                  </h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-zinc-100 bg-[#faf9f6] p-3.5"
                      >
                        <span className="text-[11px] font-bold text-[#d94e34]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-1 text-xs font-semibold text-zinc-900">
                          {pickLocalized(item.title, loc)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {venue.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-100 pt-5">
                  {venue.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#faf9f6] px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related Magazine Stories */}
          {relatedArticles.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-bold text-zinc-900">
                {dict.venue.relatedStories}
              </h2>
              <div className="grid gap-5">
                {relatedArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    locale={loc}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Clean Business-Mode Switch (Concierge vs Direct Promo) */}
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          {isDirectPromo ? (
            <DirectPromoSidebarBox venue={venue} locale={loc} />
          ) : (
            <BookingConciergeBox venue={venue} locale={loc} />
          )}
        </div>
      </div>
    </div>
  );
}
