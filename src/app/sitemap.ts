import type { MetadataRoute } from "next";
import { LOCALES, type Locale } from "@/lib/i18n";
import { CATEGORY_PAGES } from "@/lib/category-pages";
import { POPULAR_POOL_VILLAS_PATH } from "@/lib/popular-pool-villas";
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

  // Korean-only landing page
  entries.push({
    url: `${SITE_URL}/ko${POPULAR_POOL_VILLAS_PATH}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  // Dynamic published articles & venues filtered by their visible_locales
  const [articlesRes, venuesRes] = await Promise.all([
    supabase
      .from("articles")
      .select("slug, visible_locales, updated_at")
      .eq("status", "published"),
    supabase
      .from("venues")
      .select("slug, category, visible_locales, updated_at")
      .eq("status", "published"),
  ]);

  // Keep the previous sitemap rather than publish one without these pages.
  const failed = articlesRes.error ?? venuesRes.error;
  if (failed) throw new Error(`Failed to build sitemap: ${failed.message}`);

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

  // Category pages, only in languages where the category has venues
  for (const category of Object.keys(CATEGORY_PAGES)) {
    const inCategory = (venuesRes.data ?? []).filter(
      (v) => v.category === category
    );
    for (const locale of LOCALES) {
      const visible = inCategory.filter((v) =>
        ((v.visible_locales ?? LOCALES) as Locale[]).includes(locale)
      );
      if (visible.length === 0) continue;
      const latest = Math.max(
        ...visible.map((v) => new Date(v.updated_at ?? now).getTime())
      );
      entries.push({
        url: `${SITE_URL}/${locale}/places/category/${category}`,
        lastModified: new Date(latest),
        changeFrequency: "weekly",
        priority: 0.9,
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
