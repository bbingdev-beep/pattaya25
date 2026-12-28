import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title: "About | pattaya25",
    // Only Korean and English text exists; other languages show the English one.
    alternates: buildAlternates(locale === "ko" ? "ko" : "en", "/about", [
      "ko",
      "en",
    ]),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isKo = locale === "ko";

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d94e34]">
        ABOUT PATTAYA25
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        {isKo
          ? "24시간을 넘어선 파타야 로컬 매거진, pattaya25"
          : "pattaya25 — Pattaya Local Lifestyle Magazine"}
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 text-sm leading-7 text-zinc-700 sm:p-8 sm:text-base">
        {isKo ? (
          <>
            <p>
              <strong>pattaya25</strong>는 파타야의 낮과 밤을 아우르는 5개 국어
              (영어·태국어·한국어·일본어·중국어) 로컬 매거진입니다. 한식당과
              태국 맛집, 시푸드, 카페, 스파, 풀빌라, 코란섬까지 현지
              에디터가 직접 선별한 정보를 전달합니다.
            </p>
            <p>
              독자들이 신뢰할 수 있는 최신 파타야 여행 정보를 제공하고, 공식
              제휴 매장에는 간편한 예약 연결 서비스를, 일반 로컬 매장에는 정확한
              방문 정보를 안내하는 것을 목표로 합니다.
            </p>
            <p className="text-xs text-zinc-500">
              제휴·취재·콘텐츠 문의: pattaya00025@gmail.com
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>pattaya25</strong> is a 5-language (English, Thai, Korean,
              Japanese, and Chinese) local lifestyle magazine covering Pattaya
              from morning cafes to late-night kitchens.
            </p>
            <p>
              Our editorial team curates verified local dining, wellness spas,
              cafes, pool villas, and Koh Larn stays with clear visitor
              information and optional concierge booking support for partner
              venues.
            </p>
            <p className="text-xs text-zinc-500">
              Editorial & Partnership Inquiries: pattaya00025@gmail.com
            </p>
          </>
        )}
      </div>
    </div>
  );
}
