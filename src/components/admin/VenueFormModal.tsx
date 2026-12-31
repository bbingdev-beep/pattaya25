"use client";

import { useState } from "react";
import { X, Save } from "lucide-react";
import { LOCALES, LOCALE_META, type Locale, type LocalizedText } from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import type { Venue } from "@/lib/types";
import { VisibleLocalesSelector } from "./VisibleLocalesSelector";
import { ImageUploadField } from "./ImageUploadField";

export interface AdminVenueRow extends Venue {
  status: "draft" | "published" | "archived";
}

const CATEGORIES = [
  "korean-restaurant",
  "pool-villa",
  "thai-restaurant",
  "seafood",
  "japanese-restaurant",
  "chinese-restaurant",
  "restaurant",
  "cafe",
  "ktv",
  "spa",
  "rooftop",
  "nightlife",
  "beach-club",
  "activity",
  "rental",
] as const;

const AREAS = [
  "walking-street",
  "central-pattaya",
  "naklua",
  "pratumnak",
  "north-pattaya",
  "jomtien",
  "koh-larn",
  "east-pattaya",
  "sattahip",
  "sriracha",
] as const;

export function VenueFormModal({
  venue,
  onClose,
  onSaved,
}: {
  venue: AdminVenueRow | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEdit = Boolean(venue);
  const [activeLang, setActiveLang] = useState<Locale>("ko");

  const [slug, setSlug] = useState(venue?.slug ?? "");
  const [bookingMode, setBookingMode] = useState<"concierge" | "direct_promo">(
    venue?.booking_mode ?? "concierge"
  );
  const [visibleLocales, setVisibleLocales] = useState<Locale[]>(
    venue?.visible_locales ?? []
  );
  const [phone, setPhone] = useState(venue?.phone ?? "");
  const [websiteUrl, setWebsiteUrl] = useState(venue?.website_url ?? "");
  const [spokenLanguagesText, setSpokenLanguagesText] = useState(
    (venue?.spoken_languages ?? []).join(", ")
  );
  const [category, setCategory] = useState<string>(venue?.category ?? "restaurant");
  const [area, setArea] = useState<string>(venue?.area ?? "central-pattaya");
  const [timeOfDay, setTimeOfDay] = useState<"day" | "night" | "both">(
    venue?.time_of_day ?? "both"
  );
  const [status, setStatus] = useState<"draft" | "published" | "archived">(
    venue?.status ?? "published"
  );
  const [name, setName] = useState<LocalizedText>(venue?.name ?? {});
  const [tagline, setTagline] = useState<LocalizedText>(venue?.tagline ?? {});
  const [description, setDescription] = useState<LocalizedText>(
    venue?.description ?? {}
  );
  const [promoBadge, setPromoBadge] = useState<LocalizedText>(
    venue?.promo_badge ?? {}
  );

  const [address, setAddress] = useState(venue?.address ?? "");
  const [googleMapsUrl, setGoogleMapsUrl] = useState(venue?.google_maps_url ?? "");
  const [openingHours, setOpeningHours] = useState(venue?.opening_hours ?? "11:00 – 23:00");
  const [priceTier, setPriceTier] = useState(venue?.price_tier ?? 2);
  const [priceRange, setPriceRange] = useState(venue?.price_range ?? "");
  const [rating, setRating] = useState(Number(venue?.rating ?? 4.7));
  const [coverImageUrl, setCoverImageUrl] = useState(
    venue?.cover_image_url ??
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80"
  );
  const [tagsText, setTagsText] = useState((venue?.tags ?? []).join(", "));
  const [isPartner, setIsPartner] = useState(venue?.is_partner ?? true);
  const [isFeatured, setIsFeatured] = useState(venue?.is_featured ?? false);
  const [affiliateUrl, setAffiliateUrl] = useState(venue?.affiliate_url ?? "");
  const [lineId, setLineId] = useState(venue?.line_id ?? "@pattaya25vip");
  const [whatsappNumber, setWhatsappNumber] = useState(
    venue?.whatsapp_number ?? "66812345678"
  );
  const [kakaoUrl, setKakaoUrl] = useState(
    venue?.kakao_channel_url ?? "https://pf.kakao.com/_pattaya25"
  );

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (visibleLocales.length === 0) {
      setErrorMsg("노출 언어를 최소 1개 이상 선택해 주세요.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);

    const hasPromo = Object.values(promoBadge).some((v) => v && v.trim().length > 0);
    const payload = {
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      booking_mode: bookingMode,
      visible_locales: visibleLocales,
      phone: phone.trim() || null,
      website_url: websiteUrl.trim() || null,
      spoken_languages: spokenLanguagesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      category,
      area,
      time_of_day: timeOfDay,
      status,
      name,
      tagline,
      description,
      promo_badge: hasPromo ? promoBadge : null,
      address: address.trim(),
      google_maps_url: googleMapsUrl.trim() || null,
      opening_hours: openingHours.trim(),
      price_tier: Number(priceTier),
      price_range: priceRange.trim() || null,
      rating: Number(rating),
      cover_image_url: coverImageUrl.trim(),
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      is_partner: isPartner,
      is_featured: isFeatured,
      affiliate_url: affiliateUrl.trim() || null,
      line_id: lineId.trim() || null,
      whatsapp_number: whatsappNumber.trim() || null,
      kakao_channel_url: kakaoUrl.trim() || null,
      updated_at: new Date().toISOString(),
    };

    const supabase = getSupabaseBrowserClient();
    const res = isEdit && venue
      ? await supabase.from("venues").update(payload).eq("id", venue.id)
      : await supabase.from("venues").insert(payload);

    setSaving(false);
    if (res.error) {
      setErrorMsg(res.error.message);
      return;
    }

    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 className="text-lg font-bold text-zinc-900">
            {isEdit ? "업체 수정" : "새 업체 등록"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Required Visible Locales Selector */}
          <VisibleLocalesSelector
            value={visibleLocales}
            onChange={setVisibleLocales}
          />

          {/* Booking Mode Selector */}
          <div className="rounded-xl border border-zinc-200 bg-[#faf9f6] p-4">
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
              업체 운영 유형 (예약 화면 분기)
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setBookingMode("concierge")}
                className={`rounded-xl border p-3 text-left transition ${
                  bookingMode === "concierge"
                    ? "border-[#d94e34] bg-[#fdf2f0]"
                    : "border-zinc-200 bg-white"
                }`}
              >
                <p className="text-sm font-bold text-zinc-900">
                  커미션 예약 대행 (Concierge)
                </p>
                <p className="mt-0.5 text-xs text-zinc-600">
                  코스 선택 · 실시간 합계 · 상담 먼저 하기 · 업체 전화 비노출
                </p>
              </button>
              <button
                type="button"
                onClick={() => setBookingMode("direct_promo")}
                className={`rounded-xl border p-3 text-left transition ${
                  bookingMode === "direct_promo"
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-900"
                }`}
              >
                <p className="text-sm font-bold">
                  단순 홍보 (Direct Promo)
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    bookingMode === "direct_promo"
                      ? "text-zinc-300"
                      : "text-zinc-600"
                  }`}
                >
                  직접 전화 · 지도 · QR 공유 · 대표 메뉴 (예약 대행 폼 없음)
                </p>
              </button>
            </div>

            {bookingMode === "direct_promo" && (
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-700">
                    업체 전화번호
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+66 38 123 456"
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-700">
                    공식 웹/인스타 URL
                  </label>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://instagram.com/..."
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-700">
                    이용 가능 언어 (쉼표)
                  </label>
                  <input
                    type="text"
                    value={spokenLanguagesText}
                    onChange={(e) => setSpokenLanguagesText(e.target.value)}
                    placeholder="Thai, English, Korean"
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Core Meta */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                Slug (URL) *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="horizon-sky-lounge"
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm outline-none focus:border-zinc-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                업종 *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm outline-none focus:border-zinc-900"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                지역 *
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm outline-none focus:border-zinc-900"
              >
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                시간대
              </label>
              <select
                value={timeOfDay}
                onChange={(e) =>
                  setTimeOfDay(e.target.value as "day" | "night" | "both")
                }
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              >
                <option value="day">Day</option>
                <option value="night">Night</option>
                <option value="both">Both</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                상태
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "draft" | "published" | "archived")
                }
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                가격대 (1~4)
              </label>
              <input
                type="number"
                min={1}
                max={4}
                value={priceTier}
                onChange={(e) => setPriceTier(Number(e.target.value))}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                평점
              </label>
              <input
                type="number"
                step="0.1"
                min={1}
                max={5}
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700">
              표시 가격대 (선택, 비워두면 상세페이지에서 숨김)
            </label>
            <input
              type="text"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              placeholder="예: 200–400 THB 또는 2,300–3,500 THB"
              className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
            />
          </div>

          {/* 4-Language Content Section */}
          <div className="rounded-xl border border-zinc-200 bg-[#faf9f6] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                5개 국어 콘텐츠 입력
              </span>
              <div className="flex gap-1">
                {LOCALES.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setActiveLang(loc)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      activeLang === loc
                        ? "bg-zinc-900 text-white"
                        : "bg-white text-zinc-600 ring-1 ring-zinc-200"
                    }`}
                  >
                    {LOCALE_META[loc].short} ({LOCALE_META[loc].nativeName})
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-700">
                  매장명 ({LOCALE_META[activeLang].short}) *
                </label>
                <input
                  type="text"
                  required={activeLang === "ko" || activeLang === "en"}
                  value={name[activeLang] ?? ""}
                  onChange={(e) =>
                    setName((prev) => ({ ...prev, [activeLang]: e.target.value }))
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-700">
                  한 줄 요약 ({LOCALE_META[activeLang].short})
                </label>
                <input
                  type="text"
                  value={tagline[activeLang] ?? ""}
                  onChange={(e) =>
                    setTagline((prev) => ({
                      ...prev,
                      [activeLang]: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-700">
                  상세 소개 ({LOCALE_META[activeLang].short})
                </label>
                <textarea
                  rows={3}
                  value={description[activeLang] ?? ""}
                  onChange={(e) =>
                    setDescription((prev) => ({
                      ...prev,
                      [activeLang]: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-700">
                  pattaya25 특가/혜택 배지 ({LOCALE_META[activeLang].short})
                </label>
                <input
                  type="text"
                  value={promoBadge[activeLang] ?? ""}
                  onChange={(e) =>
                    setPromoBadge((prev) => ({
                      ...prev,
                      [activeLang]: e.target.value,
                    }))
                  }
                  placeholder="예: 웰컴 드링크 무료 / 15% 할인"
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Location, Media & Booking Channels */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                주소 *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                영업시간 *
              </label>
              <input
                type="text"
                required
                value={openingHours}
                onChange={(e) => setOpeningHours(e.target.value)}
                placeholder="16:00 – 01:00"
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <ImageUploadField
                label="대표 이미지"
                folder="venues"
                value={coverImageUrl}
                onChange={setCoverImageUrl}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                구글 지도 링크
              </label>
              <input
                type="url"
                value={googleMapsUrl}
                onChange={(e) => setGoogleMapsUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                제휴 예약 URL (Affiliate)
              </label>
              <input
                type="url"
                value={affiliateUrl}
                onChange={(e) => setAffiliateUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                태그 (쉼표 구분)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="sunset, rooftop, seafood"
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                LINE ID
              </label>
              <input
                type="text"
                value={lineId}
                onChange={(e) => setLineId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                WhatsApp 번호
              </label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                카카오 채널 URL
              </label>
              <input
                type="url"
                value={kakaoUrl}
                onChange={(e) => setKakaoUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={isPartner}
                onChange={(e) => setIsPartner(e.target.checked)}
                className="h-4 w-4 accent-[#d94e34]"
              />
              pattaya25 공식 VIP 제휴 업체
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#d94e34]"
              />
              메인 추천(Featured)
            </label>
          </div>

          {errorMsg && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-coral inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? "저장 중..." : "저장하기"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
