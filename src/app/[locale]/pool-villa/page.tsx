import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { categoryHref } from "@/lib/category-pages";
import { DICTIONARIES, isValidLocale, pickLocalized } from "@/lib/i18n";
import { siteMediaUrl } from "@/lib/media";
import {
  POPULAR_POOL_VILLAS,
  POPULAR_POOL_VILLAS_PATH,
  VILLA_CHECKLIST,
  VILLA_NOTES,
} from "@/lib/popular-pool-villas";
import { getPublishedVenues } from "@/lib/queries";
import { buildAlternates, SITE_URL } from "@/lib/seo";
import type { Venue } from "@/lib/types";

export const revalidate = 3600;

const LOCALE = "ko" as const;
const dict = DICTIONARIES[LOCALE];

/** City pool villas we take bookings for, in the order of VILLA_NOTES. */
async function getVillas(): Promise<Venue[]> {
  const venues = await getPublishedVenues(LOCALE, { category: "pool-villa" });
  const rank = (v: Venue) => {
    const i = VILLA_NOTES.findIndex((n) => n.slug === v.slug);
    return i === -1 ? VILLA_NOTES.length : i;
  };
  return venues
    .filter((v) => v.area !== "koh-larn")
    .sort((a, b) => rank(a) - rank(b));
}

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== LOCALE) return {};
  const title = `${POPULAR_POOL_VILLAS.title} | pattaya25`;
  const cover = (await getVillas())[0]?.cover_image_url;
  return {
    title,
    description: POPULAR_POOL_VILLAS.description,
    alternates: buildAlternates(LOCALE, POPULAR_POOL_VILLAS_PATH, [LOCALE]),
    openGraph: {
      title,
      description: POPULAR_POOL_VILLAS.description,
      type: "website",
      images: cover ? [siteMediaUrl(cover)] : [],
    },
  };
}

export default async function PopularPoolVillasPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  // Written in Korean only; other languages have the pool villa list.
  if (locale !== LOCALE) permanentRedirect(categoryHref(locale, "pool-villa"));

  const villas = await getVillas();
  // Failing here keeps the last good copy instead of caching an empty page.
  if (villas.length === 0) throw new Error("No pool villas loaded");
  const noteOf = (v: Venue) => VILLA_NOTES.find((n) => n.slug === v.slug);

  const pageUrl = `${SITE_URL}/${LOCALE}${POPULAR_POOL_VILLAS_PATH}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "pattaya25", item: `${SITE_URL}/${LOCALE}` },
        {
          name: dict.categories["pool-villa"],
          item: `${SITE_URL}${categoryHref(LOCALE, "pool-villa")}`,
        },
        { name: POPULAR_POOL_VILLAS.title, item: pageUrl },
      ].map((entry, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        ...entry,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: POPULAR_POOL_VILLAS.title,
      numberOfItems: villas.length,
      itemListOrder: "https://schema.org/ItemListUnordered",
      itemListElement: villas.map((v, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: pickLocalized(v.name, LOCALE),
        url: `${SITE_URL}/${LOCALE}/places/${v.slug}`,
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl break-keep px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Link
        href={categoryHref(LOCALE, "pool-villa")}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {dict.categories["pool-villa"]}
      </Link>

      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
          {POPULAR_POOL_VILLAS.title}
        </h1>
        <p className="mt-5 whitespace-pre-line text-base leading-8 text-zinc-700">
          {POPULAR_POOL_VILLAS.intro}
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
          파타야 풀빌라 {villas.length}곳 한눈에 비교
        </h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#faf9f6] text-xs text-zinc-500">
              <tr>
                {["업체", "위치", "규모", "한국어·한식", "특징", "이런 일행에게"].map(
                  (h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-zinc-700">
              {villas.map((v) => {
                const note = noteOf(v);
                return (
                  <tr key={v.id}>
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-3.5 font-bold text-zinc-900"
                    >
                      <a href={`#${v.slug}`} className="hover:text-[#d94e34]">
                        {note?.shortName ?? pickLocalized(v.name, LOCALE)}
                      </a>
                    </th>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      {dict.areas[v.area] ?? v.area}
                    </td>
                    <td className="px-4 py-3.5">{note?.size ?? "문의"}</td>
                    <td className="px-4 py-3.5">
                      {note?.korean ?? "예약할 때 확인"}
                    </td>
                    <td className="px-4 py-3.5">{note?.feature ?? "-"}</td>
                    <td className="px-4 py-3.5">{note?.bestFor ?? "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 space-y-14">
        {villas.map((v, idx) => {
          const note = noteOf(v);
          const name = pickLocalized(v.name, LOCALE);
          const href = `/${LOCALE}/places/${v.slug}`;
          return (
            <article
              key={v.id}
              id={v.slug}
              className="grid scroll-mt-24 gap-6 md:grid-cols-2 md:items-center"
            >
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className="block aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100"
              >
                <SmartImage
                  src={v.cover_image_url}
                  alt={`${name} 수영장과 외관`}
                  sizes="(min-width: 768px) 480px, 92vw"
                  priority={idx === 0}
                  className="h-full w-full object-cover"
                />
              </Link>
              <div>
                <p className="text-xs font-semibold text-[#d94e34]">
                  {dict.areas[v.area] ?? v.area}
                </p>
                <h2 className="mt-1.5 text-xl font-bold leading-snug text-zinc-900 sm:text-2xl">
                  {name}
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-zinc-700">
                  {note?.body ?? pickLocalized(v.tagline, LOCALE)}
                </p>
                <Link
                  href={href}
                  aria-label={`${name} 매장 상세`}
                  className="btn-ink mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
                >
                  매장 상세
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-20 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
          풀빌라 예약 전에 확인할 것
        </h2>
        <div className="mt-6 grid gap-7 md:grid-cols-2">
          {VILLA_CHECKLIST.map((item) => (
            <div key={item.title}>
              <h3 className="font-bold text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-600">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-10 text-sm leading-7 text-zinc-600">
        이 페이지의 풀빌라는 모두 pattaya25를 통해 예약을 문의할 수 있습니다.
        섬에서 조용히 묵고 싶다면{" "}
        <Link
          href={`/${LOCALE}/magazine/koh-larn-pool-villa-guide`}
          className="font-semibold text-[#c03e26] underline underline-offset-4"
        >
          코란섬 풀빌라 안내
        </Link>
        를 보세요.
      </p>
    </div>
  );
}
