import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { hasCategoryPage } from "@/lib/category-pages";
import { buildAlternates } from "@/lib/seo";
import { Suspense } from "react";
import { DICTIONARIES, isValidLocale, type Locale } from "@/lib/i18n";
import { getAvailableCategories, getPublishedVenuesPage } from "@/lib/queries";
import { PlacesFilterBar } from "@/components/PlacesFilterBar";
import { VenueCard } from "@/components/VenueCard";
import { Pagination } from "@/components/Pagination";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 12;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; area?: string; category?: string; time?: string; partner?: string; q?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const sp = await searchParams;
  const filtered = sp.area || sp.category || sp.time || sp.partner || sp.q;
  const pageNo = Number(sp.page ?? "1") || 1;
  const alternates = buildAlternates(locale as Locale, "/places");
  if (!filtered && pageNo > 1) {
    alternates.canonical = `${alternates.canonical}?page=${pageNo}`;
  }
  const dict = DICTIONARIES[locale as Locale];
  const paged = !filtered && pageNo > 1;
  return {
    title: `${dict.nav.places}${paged ? ` (${pageNo})` : ""} | pattaya25`,
    description: dict.sections.featuredVenuesSub,
    // Page numbers differ per language, so later pages declare no alternates.
    alternates: paged ? { canonical: alternates.canonical } : alternates,
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
  };
}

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
    page?: string;
    q?: string;
  }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  const sp = await searchParams;
  // A repeated ?q= arrives as an array.
  const search = (Array.isArray(sp.q) ? sp.q[0] : (sp.q ?? "")).trim();
  const requestedPage = Number(sp.page ?? "1") || 1;

  // A category on its own has a dedicated page; send old filter links there.
  if (
    sp.category &&
    hasCategoryPage(sp.category) &&
    !sp.area &&
    !sp.time &&
    !sp.partner &&
    !search
  ) {
    permanentRedirect(
      `/${loc}/places/category/${sp.category}${
        requestedPage > 1 ? `?page=${requestedPage}` : ""
      }`
    );
  }

  const [availableCategories, { venues, totalCount, page, totalPages }] =
    await Promise.all([
      getAvailableCategories(loc),
      getPublishedVenuesPage(
        loc,
        {
          area: sp.area,
          category: sp.category,
          time: sp.time,
          partnerOnly: sp.partner === "true",
          search,
        },
        requestedPage,
        PAGE_SIZE
      ),
    ]);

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
        <PlacesFilterBar
          locale={loc}
          totalCount={totalCount}
          availableCategories={availableCategories}
        />
      </Suspense>

      {venues.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
          {search
            ? dict.filters.searchNoResults.replace("{q}", () => search)
            : dict.filters.noResults}
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue) => (
              <VenueCard key={venue.id} venue={venue} locale={loc} />
            ))}
          </div>

          <Pagination
            locale={loc}
            basePath={`/${loc}/places`}
            currentPage={page}
            totalPages={totalPages}
            queryParams={{
              area: sp.area,
              category: sp.category,
              time: sp.time,
              partner: sp.partner,
              q: search || undefined,
            }}
          />
        </>
      )}
    </div>
  );
}
