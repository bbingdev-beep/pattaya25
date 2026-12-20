"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export function VenuePhotoGallery({
  coverImageUrl,
  galleryUrls = [],
  venueName,
}: {
  coverImageUrl: string;
  galleryUrls?: string[];
  venueName: string;
}) {
  const photos = [
    coverImageUrl,
    ...galleryUrls.filter((u) => u && u !== coverImageUrl),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
  const next = () => setActiveIndex((i) => (i + 1) % photos.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i + 1) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, photos.length]);

  const currentPhoto = photos[activeIndex] ?? coverImageUrl;

  return (
    <div className="w-full min-w-0">
      {/* Main Interactive Hero Photo */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentPhoto}
          alt={`${venueName} (${activeIndex + 1}/${photos.length})`}
          onClick={() => setLightboxOpen(true)}
          className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {/* Prev / Next arrows on hover when multiple photos exist */}
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white opacity-90 backdrop-blur-xs transition hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white opacity-90 backdrop-blur-xs transition hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Counter + Expand Button */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-black/85"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>
            {activeIndex + 1} / {photos.length}
          </span>
        </button>
      </div>

      {/* Integrated Thumbnail Strip */}
      {photos.length > 1 && (
        <div className="flex w-full max-w-full gap-2 overflow-x-auto border-b border-zinc-100 bg-[#faf9f6] p-3">
          {photos.map((url, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={url + idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-all sm:h-16 sm:w-24 ${
                  isSelected
                    ? "ring-2 ring-[#d94e34] ring-offset-2 ring-offset-[#faf9f6]"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`${venueName} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-5xl items-center justify-between text-white"
          >
            <div className="text-sm font-semibold">
              {venueName}{" "}
              <span className="ml-2 text-xs text-zinc-400">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Lightbox Image + Arrows */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[75vh] w-full max-w-5xl items-center justify-center"
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="absolute left-2 z-10 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-black/90 sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhoto}
              alt={`${venueName} full ${activeIndex + 1}`}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="absolute right-2 z-10 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-black/90 sm:right-4"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Lightbox Thumbnails */}
          {photos.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex max-w-full gap-2 overflow-x-auto pb-1"
            >
              {photos.map((url, idx) => (
                <button
                  key={url + idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${
                    idx === activeIndex
                      ? "ring-2 ring-[#d94e34] opacity-100"
                      : "opacity-45 hover:opacity-80"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${venueName} preview ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
