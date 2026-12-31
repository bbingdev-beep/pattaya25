"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { categoryHref } from "@/lib/category-pages";
import { DICTIONARIES, type Locale } from "@/lib/i18n";

const AREA_KEYS = [
  "all",
  "walking-street",
  "central-pattaya",
  "naklua",
  "pratumnak",
  "north-pattaya",
  "jomtien",
  "koh-larn",
  "east-pattaya",
  "sattahip",
  "sriracha",
] as const;

const CATEGORY_KEYS = [
  "all",
  "korean-restaurant",
  "pool-villa",
  "thai-restaurant",
  "seafood",
  "japanese-restaurant",
  "chinese-restaurant",
  "restaurant",
  "cafe",
  "ktv",
  "spa",
  "rooftop",
  "nightlife",
  "beach-club",
  "activity",
  "rental",
] as const;

export function PlacesFilterBar({
  locale,
  totalCount,
  category,
  availableCategories,
}: {
  locale: Locale;
  totalCount: number;
  /** Set on a category page, where the category is in the path. */
  category?: string;
  /** Categories that have venues; the others are left out of the list. */
  availableCategories: string[];
}) {
  const dict = DICTIONARIES[locale];
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentArea = searchParams.get("area") ?? "all";
  const currentCategory = category ?? searchParams.get("category") ?? "all";

  const currentSearch = searchParams.get("q") ?? "";

  // A name is looked up in the whole directory: leaving the area or category
  // on would hide the venue. Filters picked afterwards narrow the result.
  const submitSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    if (q) router.push(`/${locale}/places?${new URLSearchParams({ q })}`);
    else if (currentSearch) updateFilter("q", null);
  };

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) params.set("category", category);
    params.delete("page");
    // 화면에 없는 필터(메뉴 링크의 ?time=night 등)가 남아 결과를 가리지 않게 지운다
    params.delete("time");
    params.delete("partner");
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const nextCategory = params.get("category");
    if (nextCategory && !params.get("area") && !params.get("q")) {
      router.push(categoryHref(locale, nextCategory));
      return;
    }
    const qs = params.toString();
    router.push(`/${locale}/places${qs ? `?${qs}` : ""}`);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <form onSubmit={submitSearch} role="search" className="mb-4 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            // Remounted when the address changes, e.g. on Back.
            key={currentSearch}
            type="text"
            name="q"
            enterKeyHint="search"
            autoComplete="off"
            maxLength={80}
            defaultValue={currentSearch}
            aria-label={dict.filters.searchLabel}
            placeholder={dict.filters.searchLabel}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] py-2.5 pl-10 pr-10 text-base text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white sm:text-sm"
          />
          {currentSearch && (
            <button
              type="button"
              onClick={() => updateFilter("q", null)}
              aria-label={dict.filters.searchClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="btn-ink shrink-0 rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          {dict.filters.searchButton}
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Area Select */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            {dict.filters.allAreas}
          </label>
          <select
            value={currentArea}
            onChange={(e) => updateFilter("area", e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900"
          >
            {AREA_KEYS.map((key) => (
              <option key={key} value={key}>
                {key === "all" ? dict.filters.allAreas : dict.areas[key]}
              </option>
            ))}
          </select>
        </div>

        {/* Category Select */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            {dict.filters.allCategories}
          </label>
          <select
            value={currentCategory}
            onChange={(e) => updateFilter("category", e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900"
          >
            {CATEGORY_KEYS.filter(
              (key) =>
                key === "all" ||
                key === currentCategory ||
                availableCategories.includes(key)
            ).map((key) => (
              <option key={key} value={key}>
                {key === "all"
                  ? dict.filters.allCategories
                  : dict.categories[key]}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="mt-4 flex justify-end border-t border-zinc-100 pt-3.5">
        <span className="text-xs font-medium text-zinc-500">
          <strong className="text-zinc-900">{totalCount}</strong>{" "}
          {dict.filters.resultsCount}
        </span>
      </div>
    </div>
  );
}
