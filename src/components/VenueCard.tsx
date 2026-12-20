import Link from "next/link";
import { Clock, MapPin, Sparkles, Star } from "lucide-react";
import { DICTIONARIES, pickLocalized, type Locale } from "@/lib/i18n";
import { VENUE_MODE_COPY } from "@/lib/venue-ui-copy";
import type { Venue } from "@/lib/types";

export function VenueCard({
  venue,
  locale,
}: {
  venue: Venue;
  locale: Locale;
}) {
  const dict = DICTIONARIES[locale];
  const modeCopy = VENUE_MODE_COPY[locale];
  const name = pickLocalized(venue.name, locale);
  const tagline = pickLocalized(venue.tagline, locale);
  const promo = pickLocalized(venue.promo_badge, locale);
  const isConcierge = venue.booking_mode !== "direct_promo";

  return (
    <Link
      href={`/${locale}/places/${venue.slug}`}
      className="editorial-card group flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={venue.cover_image_url}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-zinc-800 shadow-xs">
            {dict.categories[venue.category] ?? venue.category}
          </span>
          {isConcierge ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#d94e34] px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
              <Sparkles className="h-3 w-3" />
              {modeCopy.conciergeBadge}
            </span>
          ) : (
            <span className="rounded-md bg-zinc-900/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
              {modeCopy.directPromoBadge}
            </span>
          )}
        </div>

        {/* Rating pill */}
        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-1 text-xs font-bold text-zinc-900 shadow-xs">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {Number(venue.rating).toFixed(1)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
          <MapPin className="h-3.5 w-3.5 text-zinc-400" />
          <span>{dict.areas[venue.area] ?? venue.area}</span>
          <span>·</span>
          <span className="text-zinc-600">{"฿".repeat(venue.price_tier)}</span>
        </div>

        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-[#d94e34]">
          {name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600">
          {tagline}
        </p>

        {promo && (
          <div className="mt-3.5 rounded-lg bg-[#fdf2f0] px-3 py-2 text-xs font-medium text-[#c03e26]">
            ✦ {promo}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3.5 text-xs text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            {venue.opening_hours}
          </span>
          <span className="font-semibold text-zinc-900 group-hover:text-[#d94e34]">
            {dict.venue.viewVenueDetail} →
          </span>
        </div>
      </div>
    </Link>
  );
}
