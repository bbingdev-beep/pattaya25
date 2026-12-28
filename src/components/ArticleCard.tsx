import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { DICTIONARIES, pickLocalized, type Locale } from "@/lib/i18n";
import type { Article } from "@/lib/types";

export function ArticleCard({
  article,
  locale,
  featured = false,
}: {
  article: Article;
  locale: Locale;
  featured?: boolean;
}) {
  const dict = DICTIONARIES[locale];
  const title = pickLocalized(article.title, locale);
  const excerpt = pickLocalized(article.excerpt, locale);
  const themeLabel = dict.themes[article.theme] ?? article.theme;

  if (featured) {
    return (
      <Link
        href={`/${locale}/magazine/${article.slug}`}
        className="editorial-card group grid overflow-hidden rounded-2xl lg:grid-cols-12"
      >
        <div className="relative min-h-[260px] overflow-hidden bg-zinc-100 lg:col-span-7 lg:min-h-[380px]">
          <SmartImage
            src={article.cover_image_url}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width: 1024px) 700px, 92vw"
          />
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#d94e34]">
              {themeLabel}
            </span>
            <span className="text-zinc-300">·</span>
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
              <Clock className="h-3.5 w-3.5" />
              {article.read_time_minutes} {dict.sections.minRead}
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-[#d94e34] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {excerpt}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-5">
            <span className="text-xs font-medium text-zinc-500">
              {article.author_name}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#d94e34]">
              {dict.sections.readStory}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/${locale}/magazine/${article.slug}`}
      className="editorial-card group grid overflow-hidden rounded-2xl sm:grid-cols-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 sm:col-span-5 sm:aspect-auto">
        <SmartImage
          src={article.cover_image_url}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 640px) 260px, 92vw"
        />
      </div>

      <div className="flex flex-col justify-center p-5 sm:col-span-7 sm:p-6">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[#d94e34]">
            {themeLabel}
          </span>
          <span className="text-zinc-300">·</span>
          <span className="text-zinc-500">
            {article.read_time_minutes} {dict.sections.minRead}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-bold leading-snug text-zinc-900 transition-colors group-hover:text-[#d94e34]">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
          {excerpt}
        </p>

        <div className="mt-4 text-xs font-semibold text-zinc-900 group-hover:text-[#d94e34]">
          {dict.sections.readStory} →
        </div>
      </div>
    </Link>
  );
}
