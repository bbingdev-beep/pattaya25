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
    title: "Terms of Service | pattaya25",
    // Only Korean and English text exists; other languages show the English one.
    alternates: buildAlternates(locale === "ko" ? "ko" : "en", "/terms", [
      "ko",
      "en",
    ]),
  };
}

export default async function TermsPage({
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
        TERMS OF SERVICE
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900">
        {isKo ? "이용약관" : "Terms of Service"}
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 text-sm leading-7 text-zinc-700 sm:p-8">
        <p>
          {isKo
            ? "pattaya25에 게시된 모든 매거진 아티클과 업체 정보는 여행 편의를 위한 정보 제공을 목적으로 합니다."
            : "All editorial articles and venue listings on pattaya25 are provided for informational and travel planning purposes."}
        </p>
        <h2 className="text-base font-bold text-zinc-900">
          {isKo ? "1. 정보의 정확성 및 면책" : "1. Accuracy & Venue Changes"}
        </h2>
        <p>
          {isKo
            ? "매장의 영업시간, 가격, 프로모션은 현지 사정에 따라 예고 없이 변경될 수 있습니다. 방문 전 최신 정보를 확인해 주시기 바랍니다."
            : "Venue hours, pricing, and promotions may change without notice due to local conditions. Please confirm latest details before visiting."}
        </p>
        <h2 className="text-base font-bold text-zinc-900">
          {isKo ? "2. 제휴 예약 및 외부 링크" : "2. Partner Bookings & External Links"}
        </h2>
        <p>
          {isKo
            ? "일부 제휴 링크나 예약 연결을 통해 pattaya25가 제휴 수수료를 받을 수 있으며, 실제 서비스 제공 및 현장 이용에 대한 책임은 해당 운영 업체에 있습니다."
            : "Some links or booking concierge introductions may earn pattaya25 an affiliate commission. Actual on-site services are provided directly by each independent venue."}
        </p>
      </div>
    </div>
  );
}
