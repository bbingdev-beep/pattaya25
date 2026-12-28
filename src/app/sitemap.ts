import type { MetadataRoute } from "next";
import { LOCALES, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { supabase } from "@/lib/supabase";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  // Static localized pages
  // about/privacy/terms are written in Korean and English only.
  for (const locale of ["ko", "en"] as const) {
    entries.push(
      ...["about", "privacy", "terms"].map((page) => ({
        url: `${SITE_URL}/${locale}/${page}`,
        lastModified: now,
        changeFrequency: "yearly" as const,
        priority: 0.2,
      }))
    );
  }

  for (const locale of LOCALES) {
    entries.push(
      {
        url: `${SITE_URL}/${locale}`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 1.0,
      },
      {
        url: `${SITE_URL}/${locale}/places`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.9,
      },
      {
        url: `${SITE_URL}/${locale}/partner`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.5,
      },
      {
        url: `${SITE_URL}/${locale}/magazine`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.8,
      }
    );
  }

  // Dynamic published articles & venues filtered by their visible_locales
  const [articlesRes, venuesRes] = await Promise.all([
    supabase
      .from("articles")
      .select("slug, visible_locales, updated_at")
      .eq("status", "published"),
    supabase
      .from("venues")
      .select("slug, visible_locales, updated_at")
      .eq("status", "published"),
  ]);

  for (const art of articlesRes.data ?? []) {
    const locs = (art.visible_locales ?? LOCALES) as Locale[];
    for (const locale of locs) {
      entries.push({
        url: `${SITE_URL}/${locale}/magazine/${art.slug}`,
        lastModified: art.updated_at ? new Date(art.updated_at) : now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  }

  for (const v of venuesRes.data ?? []) {
    const locs = (v.visible_locales ?? LOCALES) as Locale[];
    for (const locale of locs) {
      entries.push({
        url: `${SITE_URL}/${locale}/places/${v.slug}`,
        lastModified: v.updated_at ? new Date(v.updated_at) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
