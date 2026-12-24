"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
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
}: {
  locale: Locale;
  totalCount: number;
}) {
  const dict = DICTIONARIES[locale];
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentArea = searchParams.get("area") ?? "all";
  const currentCategory = searchParams.get("category") ?? "all";
  const currentTime = searchParams.get("time") ?? "all";
  const partnerOnly = searchParams.get("partner") === "true";

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (!value || value === "all" || value === "false") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.push(`/${locale}/places${qs ? `?${qs}` : ""}`);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
      <div className="grid gap-4 md:grid-cols-3">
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
            {CATEGORY_KEYS.map((key) => (
              <option key={key} value={key}>
                {key === "all"
                  ? dict.filters.allCategories
                  : dict.categories[key]}
              </option>
            ))}
          </select>
        </div>

        {/* Day / Night toggle */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            {dict.filters.allTimes}
          </label>
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-zinc-200 bg-[#faf9f6] p-1">
            {(["all", "day", "night"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => updateFilter("time", t)}
                className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
                  currentTime === t
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {t === "all"
                  ? dict.filters.allTimes
                  : t === "night"
                    ? dict.filters.night
                    : dict.filters.day}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3.5">
        <button
          type="button"
          onClick={() =>
            updateFilter("partner", partnerOnly ? null : "true")
          }
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
            partnerOnly
              ? "border-[#d94e34] bg-[#fdf2f0] text-[#c03e26]"
              : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {dict.filters.partnerOnly}
        </button>

        <span className="text-xs font-medium text-zinc-500">
          <strong className="text-zinc-900">{totalCount}</strong>{" "}
          {dict.filters.resultsCount}
        </span>
      </div>
    </div>
  );
}
