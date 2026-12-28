import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronDown, Clock } from "lucide-react";
import {
  DICTIONARIES,
  isValidLocale,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { siteMediaUrl } from "@/lib/media";
import { buildAlternates, SITE_URL } from "@/lib/seo";
import { getArticleBySlug, getVenuesBySlugs } from "@/lib/queries";
import { EmbeddedVenueCard } from "@/components/EmbeddedVenueCard";
import { SmartImage } from "@/components/SmartImage";
import { AdSlot } from "@/components/AdSlot";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const loc = locale as Locale;
  const article = await getArticleBySlug(slug, loc);
  if (!article) return {};

  const title = pickLocalized(article.title, loc);
  const description =
    pickLocalized(article.excerpt, loc) || pickLocalized(article.subtitle, loc);

  return {
    title: `${title} | pattaya25`,
    description,
    alternates: buildAlternates(
      loc,
      `/magazine/${article.slug}`,
      article.visible_locales
    ),
    openGraph: {
      title,
      description,
      type: "article",
      images: article.cover_image_url
        ? [siteMediaUrl(article.cover_image_url)]
        : [],
    },
  };
}

export default async function MagazineArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale as Locale;
  const dict = DICTIONARIES[loc];

  const article = await getArticleBySlug(slug, loc);
  if (!article) notFound();

  const embeddedSlugs = article.body_blocks
    .filter(
      (b): b is Extract<typeof b, { type: "venue_embed" }> =>
        b.type === "venue_embed"
    )
    .map((b) => b.venue_slug);

  const venuesMap = await getVenuesBySlugs(embeddedSlugs, loc);

  const title = pickLocalized(article.title, loc);
  const subtitle = pickLocalized(article.subtitle, loc);
  const themeLabel = dict.themes[article.theme] ?? article.theme;
  const allowAds = article.show_ads !== false;
  const isNightlife =
    article.theme === "nightlife" || article.theme === "tonight";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: pickLocalized(article.excerpt, loc) || subtitle,
    image: article.cover_image_url && siteMediaUrl(article.cover_image_url),
    author: { "@type": "Person", name: article.author_name },
    publisher: { "@type": "Organization", name: "pattaya25" },
    datePublished: article.published_at,
    mainEntityOfPage: `${SITE_URL}/${loc}/magazine/${article.slug}`,
  };

  const faqItems = article.body_blocks
    .filter((b): b is Extract<typeof b, { type: "faq" }> => b.type === "faq")
    .flatMap((b) => b.items)
    .map((item) => ({
      q: pickLocalized(item.q, loc),
      a: pickLocalized(item.a, loc),
    }))
    .filter((x) => x.q && x.a);

  const faqJsonLd =
    faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <article
      data-nightlife-page={isNightlife ? "true" : undefined}
      className={`pb-20 ${
        isNightlife
          ? "min-h-screen bg-[#0b0a09] text-[#f5efe6] [background-image:radial-gradient(circle_at_12%_0%,rgba(180,35,58,0.16),transparent_42%),radial-gradient(circle_at_88%_10%,rgba(212,162,83,0.12),transparent_44%)]"
          : ""
      }`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Editorial Article Header */}
      <header
        className={
          isNightlife
            ? "border-b border-[#d4a253]/20 bg-[#12100e]/80 backdrop-blur-md"
            : "border-b border-zinc-200 bg-white"
        }
      >
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href={`/${loc}`}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              isNightlife
                ? "text-[#a89f91] hover:text-[#e5b96e]"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {dict.nav.magazine}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className={
                isNightlife
                  ? "rounded-full border border-[#d4a253]/45 bg-[#d4a253]/12 px-3 py-0.5 font-bold uppercase tracking-[0.14em] text-[#e5b96e]"
                  : "font-bold uppercase tracking-wider text-[#d94e34]"
              }
            >
              {themeLabel}
            </span>
            <span className={isNightlife ? "text-[#575048]" : "text-zinc-300"}>
              ·
            </span>
            <span
              className={`inline-flex items-center gap-1 ${
                isNightlife ? "text-[#a89f91]" : "text-zinc-500"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {article.read_time_minutes} {dict.sections.minRead}
            </span>
            <span className={isNightlife ? "text-[#575048]" : "text-zinc-300"}>
              ·
            </span>
            <span className={isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"}>
              {article.author_name}
            </span>
          </div>

          <h1
            className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl ${
              isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"
              }`}
            >
              {subtitle}
            </p>
          )}

          <div
            className={`mt-8 aspect-[16/9] overflow-hidden rounded-2xl border ${
              isNightlife
                ? "border-[#d4a253]/30 bg-[#141210] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
                : "border-zinc-200 bg-zinc-100"
            }`}
          >
            <SmartImage
              src={article.cover_image_url}
              alt={title}
              className="h-full w-full object-cover"
              sizes="(min-width: 896px) 832px, 92vw"
              priority
            />
          </div>
        </div>
      </header>

      {/* Editorial Body with Embedded Venue Cards & Rich Decision Modules */}
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-7">
          {article.body_blocks.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className={`pt-4 text-2xl font-bold tracking-tight sm:text-3xl ${
                    isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                  }`}
                >
                  {pickLocalized(block.content, loc)}
                </h2>
              );
            }

            if (block.type === "paragraph") {
              return (
                <p
                  key={index}
                  className={`whitespace-pre-line text-base leading-8 sm:text-lg ${
                    isNightlife ? "text-[#d5cdc1]" : "text-zinc-700"
                  }`}
                >
                  {pickLocalized(block.content, loc)}
                </p>
              );
            }

            if (block.type === "quote") {
              return (
                <blockquote
                  key={index}
                  className={
                    isNightlife
                      ? "my-8 rounded-2xl border-l-4 border-[#d4a253] bg-[#161310] px-6 py-5 text-lg font-medium italic leading-relaxed text-[#f5efe6]"
                      : "my-8 rounded-2xl border-l-4 border-[#d94e34] bg-white px-6 py-5 text-lg font-medium italic leading-relaxed text-zinc-800 shadow-xs"
                  }
                >
                  “{pickLocalized(block.content, loc)}”
                </blockquote>
              );
            }

            if (block.type === "image") {
              const caption = pickLocalized(block.caption, loc);
              return (
                <figure key={index} className="my-8">
                  <div
                    className={`overflow-hidden rounded-2xl border ${
                      isNightlife
                        ? "border-[#d4a253]/25 bg-[#141210]"
                        : "border-zinc-200 bg-zinc-100"
                    }`}
                  >
                    <SmartImage
                      src={block.url}
                      alt={caption || title}
                      className="aspect-[16/10] w-full object-cover"
                      sizes="(min-width: 896px) 832px, 92vw"
                    />
                  </div>
                  {caption && (
                    <figcaption
                      className={`mt-2.5 text-center text-xs ${
                        isNightlife ? "text-[#a89f91]" : "text-zinc-500"
                      }`}
                    >
                      {caption}
                    </figcaption>
                  )}
                </figure>
              );
            }

            if (block.type === "venue_embed") {
              const venue = venuesMap[block.venue_slug];
              if (!venue) return null;
              return (
                <EmbeddedVenueCard
                  key={index}
                  venue={venue}
                  locale={loc}
                  editorNote={block.editor_note}
                  darkNeon={isNightlife}
                />
              );
            }

            if (block.type === "metrics") {
              return (
                <div
                  key={index}
                  className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {block.items.map((item, idx) => (
                    <div
                      key={idx}
                      className={
                        isNightlife
                          ? "rounded-2xl border border-[#d4a253]/25 bg-[#15120f] p-4"
                          : "rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs"
                      }
                    >
                      <p
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          isNightlife ? "text-[#a89f91]" : "text-zinc-400"
                        }`}
                      >
                        {pickLocalized(item.label, loc)}
                      </p>
                      <p
                        className={`mt-1.5 text-lg font-bold tracking-tight sm:text-xl ${
                          isNightlife ? "text-[#e5b96e]" : "text-zinc-900"
                        }`}
                      >
                        {pickLocalized(item.value, loc)}
                      </p>
                      {item.sub && (
                        <p
                          className={`mt-1 text-xs leading-snug ${
                            isNightlife ? "text-[#9c9284]" : "text-zinc-500"
                          }`}
                        >
                          {pickLocalized(item.sub, loc)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              );
            }

            if (block.type === "timeline") {
              const sectionTitle = block.title
                ? pickLocalized(block.title, loc)
                : "";
              return (
                <section key={index} className="my-8 space-y-4">
                  {sectionTitle && (
                    <h3
                      className={`text-xl font-bold tracking-tight sm:text-2xl ${
                        isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                      }`}
                    >
                      {sectionTitle}
                    </h3>
                  )}
                  <div className="space-y-3">
                    {block.items.map((step, idx) => (
                      <div
                        key={idx}
                        className={
                          isNightlife
                            ? "flex gap-4 rounded-2xl border border-[#d4a253]/20 bg-[#15120f] p-4 sm:p-5"
                            : "flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs sm:p-5"
                        }
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isNightlife
                              ? "bg-[#d4a253]/15 text-[#e5b96e] ring-1 ring-[#d4a253]/40"
                              : "bg-[#fdf2f0] text-[#d94e34] ring-1 ring-[#d94e34]/20"
                          }`}
                        >
                          {pickLocalized(step.badge, loc)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {step.time && (
                              <span
                                className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                  isNightlife
                                    ? "bg-[#d4a253]/12 text-[#e5b96e]"
                                    : "bg-zinc-100 text-zinc-700"
                                }`}
                              >
                                {pickLocalized(step.time, loc)}
                              </span>
                            )}
                            <h4
                              className={`text-sm font-bold sm:text-base ${
                                isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                              }`}
                            >
                              {pickLocalized(step.title, loc)}
                            </h4>
                          </div>
                          <p
                            className={`mt-1.5 text-sm leading-relaxed ${
                              isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"
                            }`}
                          >
                            {pickLocalized(step.detail, loc)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (block.type === "comparison") {
              const sectionTitle = block.title
                ? pickLocalized(block.title, loc)
                : "";
              const gridCols =
                block.items.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3";
              return (
                <section key={index} className="my-8 space-y-4">
                  {sectionTitle && (
                    <h3
                      className={`text-xl font-bold tracking-tight sm:text-2xl ${
                        isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                      }`}
                    >
                      {sectionTitle}
                    </h3>
                  )}
                  <div className={`grid gap-4 ${gridCols}`}>
                    {block.items.map((card, idx) => (
                      <div
                        key={idx}
                        className={
                          isNightlife
                            ? "flex flex-col rounded-2xl border border-[#d4a253]/25 bg-[#15120f] p-5"
                            : "flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs"
                        }
                      >
                        {card.tag && (
                          <span
                            className={`w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                              isNightlife
                                ? "bg-[#d4a253]/15 text-[#e5b96e]"
                                : "bg-[#fdf2f0] text-[#c03e26]"
                            }`}
                          >
                            {pickLocalized(card.tag, loc)}
                          </span>
                        )}
                        <h4
                          className={`mt-2.5 text-base font-bold sm:text-lg ${
                            isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                          }`}
                        >
                          {pickLocalized(card.title, loc)}
                        </h4>
                        {card.price && (
                          <p
                            className={`mt-1 text-sm font-bold ${
                              isNightlife ? "text-[#e5b96e]" : "text-[#d94e34]"
                            }`}
                          >
                            {pickLocalized(card.price, loc)}
                          </p>
                        )}
                        <ul className="mt-3.5 space-y-2 text-xs leading-relaxed sm:text-sm">
                          {card.points.map((pt, pIdx) => (
                            <li
                              key={pIdx}
                              className={`flex items-start gap-2 ${
                                isNightlife ? "text-[#cfc7ba]" : "text-zinc-600"
                              }`}
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isNightlife
                                    ? "text-[#d4a253]"
                                    : "text-[#d94e34]"
                                }`}
                              />
                              <span>{pickLocalized(pt, loc)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (block.type === "checklist") {
              const sectionTitle = block.title
                ? pickLocalized(block.title, loc)
                : "";
              return (
                <section key={index} className="my-8 space-y-4">
                  {sectionTitle && (
                    <h3
                      className={`text-xl font-bold tracking-tight sm:text-2xl ${
                        isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                      }`}
                    >
                      {sectionTitle}
                    </h3>
                  )}
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {block.items.map((item, idx) => (
                      <div
                        key={idx}
                        className={
                          isNightlife
                            ? "rounded-2xl border border-[#d4a253]/20 border-l-4 border-l-[#d4a253] bg-[#15120f] p-4"
                            : "rounded-2xl border border-zinc-200 border-l-4 border-l-[#d94e34] bg-white p-4 shadow-2xs"
                        }
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-extrabold ${
                              isNightlife ? "text-[#e5b96e]" : "text-[#d94e34]"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h4
                            className={`text-sm font-bold ${
                              isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                            }`}
                          >
                            {pickLocalized(item.title, loc)}
                          </h4>
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                            isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"
                          }`}
                        >
                          {pickLocalized(item.detail, loc)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (block.type === "faq") {
              const sectionTitle = block.title
                ? pickLocalized(block.title, loc)
                : "FAQ";
              return (
                <section
                  key={index}
                  className={
                    isNightlife
                      ? "my-10 rounded-2xl border border-[#d4a253]/25 bg-[#15120f] p-5 sm:p-7"
                      : "my-10 rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-7"
                  }
                >
                  <h3
                    className={`mb-4 text-xl font-bold tracking-tight sm:text-2xl ${
                      isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                    }`}
                  >
                    {sectionTitle}
                  </h3>
                  <div
                    className={
                      isNightlife
                        ? "divide-y divide-[#d4a253]/15"
                        : "divide-y divide-zinc-100"
                    }
                  >
                    {block.items.map((item, idx) => (
                      <details key={idx} className="group py-3.5 first:pt-0 last:pb-0">
                        <summary
                          className={`flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold sm:text-base ${
                            isNightlife ? "text-[#f5efe6]" : "text-zinc-900"
                          }`}
                        >
                          <span>{pickLocalized(item.q, loc)}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform group-open:rotate-180 ${
                              isNightlife ? "text-[#e5b96e]" : "text-zinc-400"
                            }`}
                          />
                        </summary>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            isNightlife ? "text-[#c7bfb2]" : "text-zinc-600"
                          }`}
                        >
                          {pickLocalized(item.a, loc)}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              );
            }

            return null;
          })}
        </div>

        {/* Smart AdSense Slot: automatically omitted on nightlife / show_ads=false articles */}
        {allowAds && <AdSlot slotId="pattaya25-article-bottom" />}
      </div>
    </article>
  );
}
