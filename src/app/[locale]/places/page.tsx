import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DICTIONARIES, isValidLocale, type Locale } from "@/lib/i18n";
import { getPublishedVenues } from "@/lib/queries";
import { PlacesFilterBar } from "@/components/PlacesFilterBar";
import { VenueCard } from "@/components/VenueCard";

export const dynamic = "force-dynamic";

export default async function PlacesDirectoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    area?: string;
    category?: string;
    time?: string;
    partner?: string;
  }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  const sp = await searchParams;
  const venues = await getPublishedVenues(loc, {
    area: sp.area,
    category: sp.category,
    time: sp.time,
    partnerOnly: sp.partner === "true",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d94e34]">
          pattaya25 Directory
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          {dict.nav.places}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {dict.sections.featuredVenuesSub}
        </p>
      </div>

      <Suspense fallback={null}>
        <PlacesFilterBar locale={loc} totalCount={venues.length} />
      </Suspense>

      {venues.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          {dict.filters.noResults}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} locale={loc} />
          ))}
        </div>
      )}
    </div>
  );
}
