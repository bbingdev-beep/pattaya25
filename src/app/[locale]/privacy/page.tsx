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
    title: "Privacy Policy | pattaya25",
    // Only Korean and English text exists; other languages show the English one.
    alternates: buildAlternates(locale === "ko" ? "ko" : "en", "/privacy", [
      "ko",
      "en",
    ]),
  };
}

export default async function PrivacyPage({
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
        PRIVACY POLICY
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900">
        {isKo ? "개인정보처리방침" : "Privacy Policy"}
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 text-sm leading-7 text-zinc-700 sm:p-8">
        <p>
          {isKo
            ? "pattaya25는 이용자의 개인정보를 소중히 다루며, 예약 문의·입점 신청 및 서비스 개선을 위해 필요한 최소한의 정보만 수집합니다."
            : "pattaya25 respects your privacy and collects only the minimum information needed to process reservation inquiries, partner applications, and improve site quality."}
        </p>
        <h2 className="text-base font-bold text-zinc-900">
          {isKo ? "1. 수집하는 정보 및 이용 목적" : "1. Information We Collect"}
        </h2>
        <p>
          {isKo
            ? "예약 문의 또는 입점 신청 시 이용자가 직접 입력한 이름, 메신저 ID/연락처, 방문 일정을 예약 확인 및 안내 목적으로만 사용합니다."
            : "When you submit a reservation request or partner application, we use your provided name, messenger handle/contact, and visit details solely to coordinate your request."}
        </p>
        <h2 className="text-base font-bold text-zinc-900">
          {isKo ? "2. 쿠키 및 제3자 광고 (Google AdSense)" : "2. Cookies & Third-Party Advertising (Google AdSense)"}
        </h2>
        <p>
          {isKo
            ? "본 사이트는 Google AdSense 등 제3자 광고 서비스를 사용할 수 있으며, Google은 쿠키를 활용하여 사용자의 관심사에 맞는 광고를 제공할 수 있습니다. 사용자는 Google 광고 설정에서 맞춤 광고를 비활성화할 수 있습니다."
            : "This site may use third-party advertising services such as Google AdSense, which use cookies to serve ads based on a user's prior visits. Users may opt out of personalized advertising in Google Ads Settings."}
        </p>
        <h2 className="text-base font-bold text-zinc-900">
          {isKo ? "3. 문의처" : "3. Contact"}
        </h2>
        <p>
          {isKo
            ? "개인정보 열람·삭제 요청 및 문의: pattaya00025@gmail.com"
            : "For data access or deletion requests, email: pattaya00025@gmail.com"}
        </p>
      </div>
    </div>
  );
}
