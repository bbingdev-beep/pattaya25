"use client";

import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Globe,
  Languages,
  MapPin,
  Phone,
} from "lucide-react";
import { DICTIONARIES, type Locale } from "@/lib/i18n";
import { VENUE_MODE_COPY } from "@/lib/venue-ui-copy";
import { trackEvent } from "@/lib/analytics";
import { supabase } from "@/lib/supabase";
import type { Venue } from "@/lib/types";

export function DirectPromoSidebarBox({
  venue,
  locale,
}: {
  venue: Venue;
  locale: Locale;
}) {
  const dict = DICTIONARIES[locale];
  const copy = VENUE_MODE_COPY[locale];

  const telHref = venue.phone
    ? `tel:${venue.phone.replace(/[^+\d]/g, "")}`
    : null;

  const trackClick = (channel: "maps" | "phone") => {
    trackEvent("contact_click", {
      channel,
      venue_slug: venue.slug,
      venue_category: venue.category,
      locale,
    });
    // supabase 쿼리는 then()을 호출해야 실제로 전송된다.
    void supabase.from("affiliate_clicks").insert({
      venue_id: venue.id,
      locale,
      channel,
      source_path: `/${locale}/places/${venue.slug}`,
    }).then();
  };

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
      <div>
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
          {copy.directPromoBadge}
        </span>
        <h2 className="mt-3 text-xl font-bold text-zinc-900">
          {copy.directContactTitle}
        </h2>
      </div>

      {/* Direct Action Buttons */}
      <div className="space-y-2.5">
        {telHref && (
          <a
            href={telHref}
            onClick={() => trackClick("phone")}
            className="btn-ink flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold"
          >
            <Phone className="h-4 w-4" />
            {copy.callNow}
          </a>
        )}

        {venue.google_maps_url && (
          <a
            href={venue.google_maps_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("maps")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-900"
          >
            <MapPin className="h-4 w-4 text-[#d94e34]" />
            {dict.venue.openInMaps}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        {venue.website_url && (
          <a
            href={venue.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-[#faf9f6] px-5 py-3 text-xs font-semibold text-zinc-700 transition hover:border-zinc-400"
          >
            <Globe className="h-4 w-4 text-zinc-400" />
            {copy.officialLink}
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Direct Venue Details */}
      <dl className="space-y-3 border-t border-zinc-100 pt-4 text-xs">
        <div className="flex items-start justify-between gap-3">
          <dt className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-zinc-500">
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            {dict.venue.openingHours}
          </dt>
          <dd className="text-right font-semibold text-zinc-900">
            {venue.opening_hours}
          </dd>
        </div>

        {venue.phone && (
          <div className="flex items-start justify-between gap-3">
            <dt className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-zinc-500">
              <Phone className="h-3.5 w-3.5 text-zinc-400" />
              Phone
            </dt>
            <dd className="text-right font-semibold text-zinc-900">
              {venue.phone}
            </dd>
          </div>
        )}

        {venue.spoken_languages.length > 0 && (
          <div className="flex items-start justify-between gap-3">
            <dt className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-zinc-500">
              <Languages className="h-3.5 w-3.5 text-zinc-400" />
              {copy.spokenLanguages}
            </dt>
            <dd className="text-right font-medium text-zinc-800">
              {venue.spoken_languages.join(" · ")}
            </dd>
          </div>
        )}
      </dl>

      <p className="border-t border-zinc-100 pt-4 text-[11px] leading-relaxed text-zinc-400">
        {copy.publicInfoDisclaimer}
      </p>

      <Link
        href={`/${locale}/partner`}
        className="block text-xs font-semibold text-[#d94e34] hover:underline"
      >
        {copy.partnerOwnerCta}
      </Link>
    </div>
  );
}
