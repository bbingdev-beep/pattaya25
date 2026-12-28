import { supabase } from "./supabase";
import type { Locale } from "./i18n";
import type { Article, Venue } from "./types";

export async function getPublishedArticles(locale: Locale): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("is_featured", { ascending: false })
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch articles:", error.message);
    return [];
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
    console.error("Failed to fetch article:", error.message);
    return null;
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
    console.error("Failed to fetch venues:", error.message);
    return [];
  }
  return (data ?? []) as Venue[];
}

export async function getPublishedVenuesPage(
  locale: Locale,
  filters?: {
    area?: string;
    category?: string;
    time?: string;
    partnerOnly?: boolean;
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

  let query = supabase
    .from("venues")
    .select("*", { count: "exact" })
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("is_featured", { ascending: false })
    .order("rating", { ascending: false })
    .order("created_at", { ascending: false })
    // Unique tie-breaker: without it a venue can fall between two pages.
    .order("id")
    .range(from, to);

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
    console.error("Failed to fetch paginated venues:", error.message);
    return { venues: [], totalCount: 0, page: 1, totalPages: 1 };
  }

  const totalCount = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  return {
    venues: (data ?? []) as Venue[],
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
    console.error("Failed to fetch venue:", error.message);
    return null;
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
    console.error("Failed to fetch venues by slugs:", error.message);
    return {};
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

  if (linkError || !links || links.length === 0) return [];

  const articleIds = links.map((row) => row.article_id);
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .in("id", articleIds)
    .eq("status", "published")
    .contains("visible_locales", [locale])
    .order("published_at", { ascending: false });

  if (error) return [];
  return (data ?? []) as Article[];
}
