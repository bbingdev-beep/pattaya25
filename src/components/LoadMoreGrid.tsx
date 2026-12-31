"use client";

import { Children, useState, type ReactNode } from "react";

const PAGE_SIZE = 12;

// Survives client-side navigation, so going back from an article keeps the
// list as long as the reader left it. A full page load starts at PAGE_SIZE.
let lastVisibleCount = PAGE_SIZE;

/** Hidden items stay in the HTML so search engines can follow every link. */
export function LoadMoreGrid({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const [visibleCount, setVisibleCount] = useState(lastVisibleCount);
  const items = Children.toArray(children);

  function showMore() {
    lastVisibleCount = visibleCount + PAGE_SIZE;
    setVisibleCount(lastVisibleCount);
  }

  return (
    <>
      <div className="grid auto-rows-fr gap-6 sm:grid-cols-2">
        {items.map((item, index) => (
          <div key={index} className={index < visibleCount ? "grid" : "hidden"}>
            {item}
          </div>
        ))}
      </div>
      {visibleCount < items.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={showMore}
            className="rounded-full border border-zinc-300 bg-white px-8 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-[#d94e34] hover:text-[#d94e34]"
          >
            {label} ({Math.min(visibleCount, items.length)}/{items.length})
          </button>
        </div>
      )}
    </>
  );
}
