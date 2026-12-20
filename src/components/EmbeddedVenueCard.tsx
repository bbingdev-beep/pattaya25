import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Sparkles, Star } from "lucide-react";
import {
  DICTIONARIES,
  pickLocalized,
  type Locale,
  type LocalizedText,
} from "@/lib/i18n";
import type { Venue } from "@/lib/types";

export function EmbeddedVenueCard({
  venue,
  locale,
  editorNote,
}: {
  venue: Venue;
  locale: Locale;
  editorNote?: LocalizedText;
}) {
  const dict = DICTIONARIES[locale];
  const name = pickLocalized(venue.name, locale);
  const tagline = pickLocalized(venue.tagline, locale);
  const promo = pickLocalized(venue.promo_badge, locale);
  const noteText = pickLocalized(editorNote, locale);

  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-100 bg-[#faf9f6] px-4 py-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#d94e34]">
          <Sparkles className="h-3.5 w-3.5" />
          {dict.venue.editorPickInArticle}
        </span>
        <span className="inline-flex items-center gap-1 font-bold text-zinc-800">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {Number(venue.rating).toFixed(1)}
        </span>
      </div>

      <div className="grid sm:grid-cols-12">
        <div className="relative min-h-[190px] bg-zinc-100 sm:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={venue.cover_image_url}
            alt={name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-5 sm:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1 font-medium text-zinc-700">
                <MapPin className="h-3.5 w-3.5 text-[#d94e34]" />
                {dict.areas[venue.area] ?? venue.area}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {venue.opening_hours}
              </span>
            </div>

            <h4 className="mt-1.5 text-xl font-bold text-zinc-900">{name}</h4>
            <p className="mt-1 text-sm text-zinc-600">{tagline}</p>

            {promo && (
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#fdf2f0] px-3 py-1.5 text-xs font-semibold text-[#c03e26]">
                ✦ {promo}
              </div>
            )}

            {noteText && (
              <p className="mt-3 border-l-2 border-[#d94e34] pl-3 text-xs leading-relaxed text-zinc-600">
                {noteText}
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              href={`/${locale}/places/${venue.slug}`}
              className="btn-coral inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              {dict.venue.viewVenueDetail}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {venue.google_maps_url && (
              <a
                href={venue.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900"
              >
                {dict.venue.openInMaps}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
