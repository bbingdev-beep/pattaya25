"use client";

import { useState } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";
import { DICTIONARIES, type Locale } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

const CATEGORY_OPTIONS = [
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

const AREA_OPTIONS = [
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

export function PartnerApplicationForm({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];

  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState<string>("restaurant");
  const [area, setArea] = useState<string>("central-pattaya");
  const [contactName, setContactName] = useState("");
  const [contactChannel, setContactChannel] = useState<
    "line" | "whatsapp" | "kakao" | "email" | "phone"
  >(
    locale === "th" || locale === "ja"
      ? "line"
      : locale === "ko"
        ? "kakao"
        : "whatsapp"
  );
  const [contactHandle, setContactHandle] = useState("");
  const [mapsUrl, setMapsUrl] = useState("");
  const [socialUrl, setSocialUrl] = useState("");
  const [photoUrlsText, setPhotoUrlsText] = useState("");
  const [description, setDescription] = useState("");
  const [tier, setTier] = useState<
    "affiliate" | "free_listing" | "sponsored_feature"
  >("affiliate");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const photoUrls = photoUrlsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const { error } = await supabase.from("partner_submissions").insert({
      locale,
      business_name: businessName.trim(),
      category,
      area,
      contact_name: contactName.trim(),
      contact_channel: contactChannel,
      contact_handle: contactHandle.trim(),
      google_maps_url: mapsUrl.trim() || null,
      instagram_or_website: socialUrl.trim() || null,
      photo_urls: photoUrls,
      description: description.trim() || null,
      partnership_tier: tier,
      status: "pending",
    });

    setSubmitting(false);
    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-10 text-center shadow-xs">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-4 text-2xl font-bold text-zinc-900">
          {dict.partner.successTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600">
          {dict.partner.successBody}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8"
    >
      {/* Partnership Tier Selection */}
      <div>
        <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-zinc-500">
          {dict.partner.tierLabel}
        </label>
        <div className="grid gap-3 md:grid-cols-3">
          {(["affiliate", "free_listing", "sponsored_feature"] as const).map(
            (key) => {
              const item = dict.partner.tiers[key];
              const selected = tier === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTier(key)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#d94e34] bg-[#fdf2f0]"
                      : "border-zinc-200 bg-[#faf9f6] hover:border-zinc-400"
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold text-zinc-900">
                    {key === "affiliate" && (
                      <Sparkles className="h-3.5 w-3.5 text-[#d94e34]" />
                    )}
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {item.desc}
                  </p>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Business info */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.businessName} *
          </label>
          <input
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder={dict.partner.businessNamePlaceholder}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.category} *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {dict.categories[c]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.area} *
          </label>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
          >
            {AREA_OPTIONS.map((a) => (
              <option key={a} value={a}>
                {dict.areas[a]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contact info */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.contactName} *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.contactChannel} *
          </label>
          <select
            value={contactChannel}
            onChange={(e) =>
              setContactChannel(
                e.target.value as
                  | "line"
                  | "whatsapp"
                  | "kakao"
                  | "email"
                  | "phone"
              )
            }
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
          >
            <option value="line">LINE</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="kakao">KakaoTalk</option>
            <option value="phone">Phone</option>
            <option value="email">Email</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.contactHandle} *
          </label>
          <input
            type="text"
            required
            value={contactHandle}
            onChange={(e) => setContactHandle(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
          />
        </div>
      </div>

      {/* Links */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.mapsUrl}
          </label>
          <input
            type="url"
            value={mapsUrl}
            onChange={(e) => setMapsUrl(e.target.value)}
            placeholder="https://maps.google.com/..."
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {dict.partner.socialUrl}
          </label>
          <input
            type="url"
            value={socialUrl}
            onChange={(e) => setSocialUrl(e.target.value)}
            placeholder="https://instagram.com/..."
            className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {dict.partner.photoUrls}
        </label>
        <textarea
          rows={2}
          value={photoUrlsText}
          onChange={(e) => setPhotoUrlsText(e.target.value)}
          placeholder={dict.partner.photoUrlsHint}
          className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {dict.partner.description}
        </label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={dict.partner.descriptionPlaceholder}
          className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
        />
      </div>

      {errorMsg && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-coral flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? dict.partner.submitting : dict.partner.submit}
      </button>
    </form>
  );
}
