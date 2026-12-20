import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Star,
  Tag,
} from "lucide-react";
import {
  DICTIONARIES,
  isValidLocale,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { buildAlternates, SITE_URL } from "@/lib/seo";
import { VENUE_MODE_COPY } from "@/lib/venue-ui-copy";
import { getArticlesForVenue, getVenueBySlug } from "@/lib/queries";
import { BookingConciergeBox } from "@/components/BookingConciergeBox";
import { DirectPromoSidebarBox } from "@/components/DirectPromoSidebarBox";
import { ArticleCard } from "@/components/ArticleCard";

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
  const description =
    pickLocalized(venue.tagline, loc) || pickLocalized(venue.description, loc);

  return {
    title: `${name} — Pattaya | pattaya25`,
    description,
    alternates: buildAlternates(
      loc,
      `/places/${venue.slug}`,
      venue.visible_locales
    ),
    openGraph: {
      title: `${name} | pattaya25`,
      description,
      images: venue.cover_image_url ? [venue.cover_image_url] : [],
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
    image: venue.cover_image_url,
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

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Original Wide Editorial Venue Layout */}
        <div className="space-y-8 lg:col-span-7 xl:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <div className="relative aspect-[16/10] bg-zinc-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={venue.cover_image_url}
                alt={name}
                className="h-full w-full object-cover"
              />
              <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-bold text-zinc-900 shadow-xs">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {Number(venue.rating).toFixed(1)}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-[#d94e34]">
                  {dict.categories[venue.category] ?? venue.category}
                </span>
                <span className="text-zinc-300">·</span>
                <span className="font-medium text-zinc-600">
                  {dict.areas[venue.area] ?? venue.area}
                </span>
              </div>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                {name}
              </h1>
              <p className="mt-2 text-base font-medium text-zinc-600">
                {tagline}
              </p>

              {/* Info Grid */}
              <div className="mt-6 grid gap-3 border-y border-zinc-100 py-5 sm:grid-cols-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-[#d94e34]" />
                    {dict.venue.openingHours}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                    {venue.opening_hours}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    <Tag className="h-3.5 w-3.5 text-[#d94e34]" />
                    {dict.venue.priceRange}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                    {"฿".repeat(venue.price_tier)}
                  </p>
                </div>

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

              <p className="mt-6 whitespace-pre-line text-base leading-8 text-zinc-700">
                {description}
              </p>
              <p className="mt-4 text-xs text-zinc-500">{venue.address}</p>

              {/* Real Venue Photo Gallery if present */}
              {venue.gallery_urls && venue.gallery_urls.length > 0 && (
                <div className="mt-6 border-t border-zinc-100 pt-6">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {venue.gallery_urls.map((imgUrl, idx) => (
                      <a
                        key={idx}
                        href={imgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imgUrl}
                          alt={`${name} photo ${idx + 1}`}
                          className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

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
        <div className="lg:col-span-5 xl:col-span-4">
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
