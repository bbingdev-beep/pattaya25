"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { DICTIONARIES, isValidLocale } from "@/lib/i18n";

/** Shown when a page could not load its data, e.g. while the database restarts. */
export default function LocaleError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  const { locale } = useParams<{ locale: string }>();
  const text = DICTIONARIES[isValidLocale(locale) ? locale : "en"].errorPage;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl break-keep px-4 py-24 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
        {text.title}
      </h1>
      <p className="mt-3 text-sm leading-7 text-zinc-600">{text.body}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="btn-ink mt-6 rounded-full px-6 py-2.5 text-sm font-bold"
      >
        {text.retry}
      </button>
    </div>
  );
}
