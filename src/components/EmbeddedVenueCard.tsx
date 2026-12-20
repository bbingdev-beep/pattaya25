import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Sparkles } from "lucide-react";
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
  darkNeon = false,
}: {
  venue: Venue;
  locale: Locale;
  editorNote?: LocalizedText;
  darkNeon?: boolean;
}) {
  const dict = DICTIONARIES[locale];
  const name = pickLocalized(venue.name, locale);
  const tagline = pickLocalized(venue.tagline, locale);
  const promo = pickLocalized(venue.promo_badge, locale);
  const noteText = pickLocalized(editorNote, locale);

  if (darkNeon) {
    return (
      <div className="my-8 overflow-hidden rounded-2xl border border-[#d4a253]/30 bg-[#141210] shadow-[0_18px_48px_-18px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between border-b border-[#d4a253]/15 bg-[#1b1815] px-4 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-[#e5b96e]">
            <Sparkles className="h-3.5 w-3.5" />
            {dict.venue.editorPickInArticle}
          </span>
        </div>

        <div className="grid sm:grid-cols-12">
          <div className="relative min-h-[190px] bg-[#1d1a17] sm:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={venue.cover_image_url}
              alt={name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-5 sm:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#a89f91]">
                <span className="inline-flex items-center gap-1 font-medium text-[#e5b96e]">
                  <MapPin className="h-3.5 w-3.5" />
                  {dict.areas[venue.area] ?? venue.area}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {venue.opening_hours}
                </span>
              </div>

              <h4 className="mt-1.5 text-xl font-bold text-[#f5efe6]">
                {name}
              </h4>
              <p className="mt-1 text-sm text-[#c7bfb2]">{tagline}</p>

              {promo && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#d4a253]/35 bg-[#d4a253]/10 px-3 py-1.5 text-xs font-semibold text-[#f0cc8b]">
                  ✦ {promo}
                </div>
              )}

              {noteText && (
                <p className="mt-3 border-l-2 border-[#b4233a] pl-3 text-xs leading-relaxed text-[#c7bfb2]">
                  {noteText}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/${locale}/places/${venue.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#d4a253] px-4 py-2 text-xs font-bold text-[#0b0a09] transition hover:bg-[#e5b96e]"
              >
                {dict.venue.viewVenueDetail}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {venue.google_maps_url && (
                <a
                  href={venue.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#d4a253]/30 px-3.5 py-2 text-xs font-medium text-[#d8cfc2] transition-colors hover:border-[#e5b96e] hover:text-[#f5efe6]"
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

  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-100 bg-[#faf9f6] px-4 py-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#d94e34]">
          <Sparkles className="h-3.5 w-3.5" />
          {dict.venue.editorPickInArticle}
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
