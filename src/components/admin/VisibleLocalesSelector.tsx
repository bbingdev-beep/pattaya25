"use client";

import { LOCALES, LOCALE_META, type Locale } from "@/lib/i18n";

export function VisibleLocalesSelector({
  value,
  onChange,
}: {
  value: Locale[];
  onChange: (next: Locale[]) => void;
}) {
  const toggle = (loc: Locale) => {
    if (value.includes(loc)) {
      onChange(value.filter((item) => item !== loc));
    } else {
      onChange([...value, loc]);
    }
  };

  return (
    <div className="rounded-xl border border-[#f5c7bd] bg-[#fdf2f0]/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#b33620]">
            노출 언어 선택 (필수 · 최소 1개 이상) *
          </label>
          <p className="mt-0.5 text-[11px] text-zinc-600">
            선택된 언어 페이지에서만 이 콘텐츠가 노출됩니다. (미선택 언어에서는
            완전 비노출)
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChange([...LOCALES])}
            className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 hover:border-zinc-400"
          >
            전체 5개국
          </button>
          <button
            type="button"
            onClick={() => onChange(["ko"])}
            className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 hover:border-zinc-400"
          >
            KR 전용
          </button>
          <button
            type="button"
            onClick={() => onChange(["ja"])}
            className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 hover:border-zinc-400"
          >
            JP 전용
          </button>
          <button
            type="button"
            onClick={() => onChange(["zh"])}
            className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 hover:border-zinc-400"
          >
            CN 전용
          </button>
          <button
            type="button"
            onClick={() => onChange(["ko", "ja", "zh"])}
            className="rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 hover:border-zinc-400"
          >
            한·일·중
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {LOCALES.map((loc) => {
          const checked = value.includes(loc);
          return (
            <button
              key={loc}
              type="button"
              onClick={() => toggle(loc)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                checked
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  checked ? "bg-[#d94e34]" : "bg-zinc-300"
                }`}
              />
              {LOCALE_META[loc].short} ({LOCALE_META[loc].nativeName})
            </button>
          );
        })}
      </div>

      {value.length === 0 && (
        <p className="mt-2 text-xs font-semibold text-red-600">
          최소 1개 이상의 노출 언어를 선택해야 저장할 수 있습니다.
        </p>
      )}
    </div>
  );
}
