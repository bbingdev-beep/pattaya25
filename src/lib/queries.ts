import { supabase } from "./supabase";
import { LOCALES, type Locale } from "./i18n";
import type { Article, Venue } from "./types";

/**
 * A failed query must not look like "no such venue": a 404 or an empty list
 * would be cached and could drop pages from search. Throwing answers with a
 * temporary 500, or keeps the last good copy of a cached page.
 */
function fail(what: string, error: { message: string }): never {
  throw new Error(`${what}: ${error.message}`);
}

export async function getPublishedArticles(locale: Locale): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("is_featured", { ascending: false })
    .order("published_at", { ascending: false });

  if (error) {
    fail("Failed to fetch articles", error);
  }
  return (data ?? []) as Article[];
}

export async function getArticleBySlug(
  slug: string,
  locale: Locale
): Promise<Article | null> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .maybeSingle();

  if (error) {
    fail("Failed to fetch article", error);
  }
  return (data as Article) ?? null;
}

export async function getPublishedVenues(
  locale: Locale,
  filters?: {
    area?: string;
    category?: string;
    time?: string;
    partnerOnly?: boolean;
  }
): Promise<Venue[]> {
  let query = supabase
    .from("venues")
    .select("*")
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("is_featured", { ascending: false })
    .order("rating", { ascending: false });

  if (filters?.area && filters.area !== "all") {
    query = query.eq("area", filters.area);
  }
  if (filters?.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }
  if (filters?.time && filters.time !== "all") {
    if (filters.time === "day") {
      query = query.in("time_of_day", ["day", "both"]);
    } else if (filters.time === "night") {
      query = query.in("time_of_day", ["night", "both"]);
    }
  }
  if (filters?.partnerOnly) {
    query = query.eq("is_partner", true);
  }

  const { data, error } = await query;
  if (error) {
    fail("Failed to fetch venues", error);
  }
  return (data ?? []) as Venue[];
}

/** Lower case, without the spaces and punctuation people type differently. */
function normalizeName(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "");
}

/** True when every typed word is part of the venue's name in some language. */
function matchesName(
  venue: { slug: string; name: unknown },
  words: string[]
): boolean {
  const names = [venue.slug, ...Object.values(venue.name ?? {})]
    .map((n) => normalizeName(String(n)))
    .join("|");
  return words.every((word) => names.includes(word));
}

export async function getPublishedVenuesPage(
  locale: Locale,
  filters?: {
    area?: string;
    category?: string;
    time?: string;
    partnerOnly?: boolean;
    /** Part of a venue name, in any of the site's languages. */
    search?: string;
  },
  page = 1,
  pageSize = 12
): Promise<{
  venues: Venue[];
  totalCount: number;
  page: number;
  totalPages: number;
}> {
  const safePage = Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
  const from = (safePage - 1) * pageSize;
  const to = from + pageSize - 1;

  const words = (filters?.search ?? "")
    .slice(0, 80)
    .split(/\s+/)
    .map(normalizeName)
    .filter(Boolean);

  let query = supabase
    .from("venues")
    .select(words.length ? "id, slug, name" : "*", { count: "exact" })
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("is_featured", { ascending: false })
    .order("rating", { ascending: false })
    .order("created_at", { ascending: false })
    // Unique tie-breaker: without it a venue can fall between two pages.
    .order("id");
  // Names are compared here rather than in the database, so that "시와카페"
  // also finds "시와 카페". One request returns at most 1,000 venues.
  if (!words.length) query = query.range(from, to);

  if (filters?.area && filters.area !== "all") {
    query = query.eq("area", filters.area);
  }
  if (filters?.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }
  if (filters?.time && filters.time !== "all") {
    if (filters.time === "day") {
      query = query.in("time_of_day", ["day", "both"]);
    } else if (filters.time === "night") {
      query = query.in("time_of_day", ["night", "both"]);
    }
  }
  if (filters?.partnerOnly) {
    query = query.eq("is_partner", true);
  }

  const { data, count, error } = await query;
  if (error) {
    // PGRST103: the page number is past the end, which is not a failure.
    if (error.code === "PGRST103") {
      return { venues: [], totalCount: 0, page: 1, totalPages: 1 };
    }
    fail("Failed to fetch paginated venues", error);
  }

  if (words.length) {
    const rows = (data ?? []) as unknown as Pick<
      Venue,
      "id" | "slug" | "name"
    >[];
    const ids = rows.filter((v) => matchesName(v, words)).map((v) => v.id);
    const totalPages = Math.max(1, Math.ceil(ids.length / pageSize));
    const current = Math.min(safePage, totalPages);
    const pageIds = ids.slice((current - 1) * pageSize, current * pageSize);
    let venues: Venue[] = [];
    if (pageIds.length) {
      const { data: full, error: fullError } = await supabase
        .from("venues")
        .select("*")
        .in("id", pageIds);
      if (fullError) {
        fail("Failed to fetch found venues", fullError);
      }
      venues = ((full ?? []) as Venue[]).sort(
        (a, b) => pageIds.indexOf(a.id) - pageIds.indexOf(b.id)
      );
    }
    return { venues, totalCount: ids.length, page: current, totalPages };
  }

  const totalCount = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  return {
    venues: (data ?? []) as unknown as Venue[],
    totalCount,
    page: Math.min(safePage, totalPages),
    totalPages,
  };
}

export async function getVenueBySlug(
  slug: string,
  locale: Locale
): Promise<Venue | null> {
  const { data, error } = await supabase
    .from("venues")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .maybeSingle();

  if (error) {
    fail("Failed to fetch venue", error);
  }
  return (data as Venue) ?? null;
}

export async function getVenuesBySlugs(
  slugs: string[],
  locale: Locale
): Promise<Record<string, Venue>> {
  if (slugs.length === 0) return {};
  const { data, error } = await supabase
    .from("venues")
    .select("*")
    .in("slug", slugs)
    .eq("status", "published")
    .contains("visible_locales", [locale]);

  if (error) {
    fail("Failed to fetch venues by slugs", error);
  }

  const map: Record<string, Venue> = {};
  for (const venue of (data ?? []) as Venue[]) {
    map[venue.slug] = venue;
  }
  return map;
}

export async function getArticlesForVenue(
  venueId: string,
  locale: Locale
): Promise<Article[]> {
  const { data: links, error: linkError } = await supabase
    .from("article_venues")
    .select("article_id")
    .eq("venue_id", venueId);

  if (linkError) fail("Failed to fetch article links", linkError);
  if (!links || links.length === 0) return [];

  const articleIds = links.map((row) => row.article_id);
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .in("id", articleIds)
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("published_at", { ascending: false });

  if (error) fail("Failed to fetch articles for venue", error);
  return (data ?? []) as Article[];
}

export async function getArticlesBySlugs(
  slugs: string[],
  locale: Locale
): Promise<Article[]> {
  if (slugs.length === 0) return [];
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .in("slug", slugs)
    .eq("status", "published")
    .contains("visible_locales", [locale]);

  if (error) {
    fail("Failed to fetch articles by slugs", error);
  }
  // Keep the order the caller asked for.
  return ((data ?? []) as Article[]).sort(
    (a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug)
  );
}

export async function getVenueAreaCounts(
  locale: Locale,
  category: string
): Promise<{ area: string; count: number }[]> {
  const { data, error } = await supabase
    .from("venues")
    .select("area")
    .eq("status", "published")
    .eq("category", category)
    .contains("visible_locales", [locale]);

  if (error) {
    fail("Failed to fetch area counts", error);
  }
  const counts = new Map<string, number>();
  for (const { area } of data ?? []) {
    counts.set(area, (counts.get(area) ?? 0) + 1);
  }
  return [...counts]
    .map(([area, count]) => ({ area, count }))
    .sort((a, b) => b.count - a.count);
}

/** Categories with at least one published venue in this language. */
export async function getAvailableCategories(
  locale: Locale
): Promise<string[]> {
  const { data, error } = await supabase
    .from("venues")
    .select("category")
    .eq("status", "published")
    .contains("visible_locales", [locale]);

  if (error) {
    fail("Failed to fetch categories", error);
  }
  return [...new Set((data ?? []).map((v) => v.category as string))];
}

/** Languages in which a category has at least one published venue. */
export async function getCategoryLocales(category: string): Promise<Locale[]> {
  const { data, error } = await supabase
    .from("venues")
    .select("visible_locales")
    .eq("status", "published")
    .eq("category", category);

  if (error) {
    fail("Failed to fetch category locales", error);
  }
  const found = new Set((data ?? []).flatMap((v) => v.visible_locales ?? []));
  return LOCALES.filter((loc) => found.has(loc));
}
