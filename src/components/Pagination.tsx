import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const NAV_LABELS: Record<Locale, { prev: string; next: string }> = {
  en: { prev: "Prev", next: "Next" },
  th: { prev: "ก่อนหน้า", next: "ถัดไป" },
  ko: { prev: "이전", next: "다음" },
  ja: { prev: "前へ", next: "次へ" },
  zh: { prev: "上一页", next: "下一页" },
};

function getPageItems(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push("...");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push("...");
  items.push(total);
  return items;
}

export function Pagination({
  locale,
  basePath,
  currentPage,
  totalPages,
  queryParams,
}: {
  locale: Locale;
  basePath: string;
  currentPage: number;
  totalPages: number;
  queryParams: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  const labels = NAV_LABELS[locale];
  const buildHref = (pageNum: number) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(queryParams)) {
      if (v) params.set(k, v);
    }
    if (pageNum > 1) params.set("page", String(pageNum));
    const qs = params.toString();
    return `${basePath}${qs ? `?${qs}` : ""}`;
  };

  const items = getPageItems(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex items-center justify-center gap-1.5"
    >
      {currentPage > 1 ? (
        <Link
          href={buildHref(currentPage - 1)}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          {labels.prev}
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-xl border border-zinc-100 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-300">
          <ChevronLeft className="h-3.5 w-3.5" />
          {labels.prev}
        </span>
      )}

      <div className="flex items-center gap-1">
        {items.map((item, idx) =>
          item === "..." ? (
            <span
              key={`dots-${idx}`}
              className="px-2 py-2 text-xs font-medium text-zinc-400"
            >
              …
            </span>
          ) : item === currentPage ? (
            <span
              key={item}
              aria-current="page"
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-xl bg-zinc-900 px-3 text-xs font-bold text-white"
            >
              {item}
            </span>
          ) : (
            <Link
              key={item}
              href={buildHref(item)}
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 transition hover:border-[#d94e34] hover:text-[#d94e34]"
            >
              {item}
            </Link>
          )
        )}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={buildHref(currentPage + 1)}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900"
        >
          {labels.next}
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-xl border border-zinc-100 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-300">
          {labels.next}
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      )}
    </nav>
  );
}
