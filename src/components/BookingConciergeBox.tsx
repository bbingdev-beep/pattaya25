"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Send,
  Sparkles,
} from "lucide-react";
import { DICTIONARIES, pickLocalized, type Locale } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { supabase } from "@/lib/supabase";
import { MessengerInquiryButtons } from "@/components/MessengerInquiryButtons";
import type { Venue } from "@/lib/types";

/** Date `days` from now, or after `from`, as YYYY-MM-DD in local time. */
function dateString(days = 0, from?: string): string {
  const d = from ? new Date(`${from}T00:00:00`) : new Date();
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function BookingConciergeBox({
  venue,
  locale,
}: {
  venue: Venue;
  locale: Locale;
}) {
  const dict = DICTIONARIES[locale];
  const promo = pickLocalized(venue.promo_badge, locale);
  const venueName = pickLocalized(venue.name, locale);
  const courses = venue.courses ?? [];

  const [selectedCourseId, setSelectedCourseId] = useState(
    courses[0]?.id ?? ""
  );
  const [customerName, setCustomerName] = useState("");
  const [contactChannel, setContactChannel] = useState<
    "kakao" | "line" | "whatsapp" | "email" | "phone"
  >(
    locale === "ko"
      ? "kakao"
      : locale === "th" || locale === "ja"
        ? "line"
        : "whatsapp"
  );
  const [contactHandle, setContactHandle] = useState("");
  // Pool villas are booked by the night: check-in and check-out, no time.
  const isStay = venue.category === "pool-villa";
  // Dates are set in the browser because the page itself may be cached.
  const [today, setToday] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  useEffect(() => {
    setToday(dateString());
    if (!isStay) setVisitDate(dateString());
  }, [isStay]);
  const [visitTime, setVisitTime] = useState("19:00");
  const [partySize, setPartySize] = useState(2);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedCourse =
    courses.find((c) => c.id === selectedCourseId) ?? courses[0] ?? null;
  const estimatedTotal = selectedCourse
    ? selectedCourse.price_thb * Math.max(1, partySize)
    : 0;

  const nights =
    isStay && visitDate && checkOutDate > visitDate
      ? Math.round((Date.parse(checkOutDate) - Date.parse(visitDate)) / 864e5)
      : 0;

  const changeVisitDate = (value: string) => {
    setVisitDate(value);
    if (isStay && value && checkOutDate <= value) {
      setCheckOutDate(dateString(1, value));
    }
  };

  const trackClick = (
    channel: "affiliate" | "line" | "whatsapp" | "kakao" | "maps"
  ) => {
    trackEvent("contact_click", {
      channel,
      venue_slug: venue.slug,
      venue_category: venue.category,
      locale,
    });
    // supabase 쿼리는 then()을 호출해야 실제로 전송된다.
    void supabase.from("affiliate_clicks").insert({
      venue_id: venue.id,
      locale,
      channel,
      source_path: `/${locale}/places/${venue.slug}`,
    }).then();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    trackEvent("booking_submit_click", {
      venue_slug: venue.slug,
      venue_category: venue.category,
      locale,
    });

    const courseLabel = selectedCourse
      ? pickLocalized(selectedCourse.label, locale)
      : null;

    const payload = {
      venue_id: venue.id,
      locale,
      customer_name: customerName.trim(),
      contact_channel: contactChannel,
      contact_handle: contactHandle.trim(),
      visit_date: visitDate,
      check_out_date: isStay ? checkOutDate : null,
      visit_time: isStay ? null : visitTime,
      party_size: Number(partySize) || 2,
      selected_course: courseLabel,
      estimated_total_thb: estimatedTotal > 0 ? estimatedTotal : null,
      notes: notes.trim() || null,
      status: "pending",
    };

    const { error } = await supabase.from("booking_inquiries").insert(payload);

    if (error) {
      setSubmitting(false);
      setErrorMsg(dict.booking.errorMessage);
      return;
    }

    // Fire-and-forget Telegram notification to admin
    void fetch("/api/notify-booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        venueName: pickLocalized(venue.name, "ko") || venueName,
        venueSlug: venue.slug,
        locale,
        customerName: payload.customer_name,
        contactChannel: payload.contact_channel,
        contactHandle: payload.contact_handle,
        visitDate: payload.visit_date,
        checkOutDate: payload.check_out_date,
        visitTime: payload.visit_time,
        partySize: payload.party_size,
        selectedCourse: payload.selected_course,
        estimatedTotalThb: payload.estimated_total_thb,
        notes: payload.notes,
      }),
    }).catch(() => {
      // Never block user confirmation if notification fails
    });

    // Track booking conversion in Google Analytics (GA4)
    trackEvent("generate_lead", {
      venue_slug: venue.slug,
      venue_category: venue.category,
      locale,
      party_size: payload.party_size,
      value: payload.estimated_total_thb ?? 0,
      currency: "THB",
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
      {/* Header & Promo */}
      <div>
        <h2 className="text-xl font-bold text-zinc-900">
          {dict.booking.title}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500">
          {dict.booking.subtitle}
        </p>

        {promo && (
          <div className="mt-4 rounded-xl border border-[#f5c7bd] bg-[#fdf2f0] px-4 py-3 text-xs font-semibold text-[#b33620]">
            ✦ {promo}
          </div>
        )}
      </div>

      {/* Primary Affiliate Link CTA */}
      {venue.affiliate_url && (
        <a
          href={venue.affiliate_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackClick("affiliate")}
          className="btn-coral flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold"
        >
          <Sparkles className="h-4 w-4" />
          {dict.venue.bookSpecial}
          <ExternalLink className="h-4 w-4" />
        </a>
      )}

      {/* 예약 폼이 있는 모든 업체에 pattaya25 공식 메신저 버튼 노출 */}
      <MessengerInquiryButtons
        locale={locale}
        venueName={venueName}
        onClick={trackClick}
      />

      {/* Booking Inquiry Form -> Supabase booking_inquiries */}
      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
          <h3 className="mt-3 text-base font-bold text-zinc-900">
            {dict.booking.successTitle}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
            {dict.booking.successBody}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            {dict.venue.requestBooking}
          </p>

          {/* Optional Course Selector if venue has courses */}
          {courses.length > 0 && (
            <div>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2.5 text-xs font-semibold text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {pickLocalized(c.label, locale)} — ฿
                    {c.price_thb.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">
              {dict.booking.name} *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={dict.booking.namePlaceholder}
              className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                {dict.booking.channel} *
              </label>
              <select
                value={contactChannel}
                onChange={(e) =>
                  setContactChannel(
                    e.target.value as
                      | "kakao"
                      | "line"
                      | "whatsapp"
                      | "email"
                      | "phone"
                  )
                }
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              >
                <option value="kakao">KakaoTalk</option>
                <option value="line">LINE</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="phone">Phone</option>
                <option value="email">Email</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                {dict.booking.partySize} *
              </label>
              <input
                type="number"
                min={1}
                max={50}
                required
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">
              {dict.booking.handle} *
            </label>
            <input
              type="text"
              required
              value={contactHandle}
              onChange={(e) => setContactHandle(e.target.value)}
              placeholder={dict.booking.handlePlaceholder}
              className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                {isStay ? dict.booking.checkIn : dict.booking.date} *
              </label>
              <input
                type="date"
                required
                min={today || undefined}
                value={visitDate}
                onChange={(e) => changeVisitDate(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
              />
            </div>
            {isStay ? (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  {dict.booking.checkOut} *
                  {nights > 0 && (
                    <span className="ml-1 font-bold text-[#c03e26]">
                      ({dict.booking.nights.replace("{n}", String(nights))})
                    </span>
                  )}
                </label>
                <input
                  type="date"
                  required
                  min={today ? dateString(1, visitDate || today) : undefined}
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
                />
              </div>
            ) : (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  {dict.booking.time}
                </label>
                <input
                  type="time"
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white"
                />
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">
              {dict.booking.notes}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isStay
                  ? dict.booking.stayNotesPlaceholder
                  : dict.booking.notesPlaceholder
              }
              className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 focus:bg-white"
            />
          </div>

          {errorMsg && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-ink flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {submitting ? dict.booking.submitting : dict.booking.submit}
          </button>
        </form>
      )}
    </div>
  );
}
