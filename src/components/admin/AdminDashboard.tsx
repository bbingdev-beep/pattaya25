"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  ExternalLink,
  Handshake,
  Lock,
  LogOut,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { LOCALE_META, pickLocalized, type Locale } from "@/lib/i18n";
import { VenueFormModal, type AdminVenueRow } from "./VenueFormModal";
import { ArticleFormModal, type AdminArticleRow } from "./ArticleFormModal";

type AdminTab = "overview" | "bookings" | "partners" | "venues" | "articles";

interface BookingRow {
  id: string;
  venue_id: string;
  locale: string;
  customer_name: string;
  contact_channel: string;
  contact_handle: string;
  visit_date: string;
  check_out_date: string | null;
  visit_time: string | null;
  party_size: number;
  selected_course: string | null;
  estimated_total_thb: number | null;
  notes: string | null;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
}

interface PartnerRow {
  id: string;
  locale: string;
  business_name: string;
  category: string;
  area: string;
  contact_name: string;
  contact_channel: string;
  contact_handle: string;
  google_maps_url: string | null;
  instagram_or_website: string | null;
  photo_urls: string[];
  description: string | null;
  partnership_tier: string;
  status: "pending" | "reviewed" | "approved" | "rejected";
  created_at: string;
}

interface ClickRow {
  id: string;
  venue_id: string;
  locale: string;
  channel: string;
  source_path: string | null;
  created_at: string;
}

export function AdminDashboard() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("bbingdev@gmail.com");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [loadingData, setLoadingData] = useState(false);
  const [venues, setVenues] = useState<AdminVenueRow[]>([]);
  const [articles, setArticles] = useState<AdminArticleRow[]>([]);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [clicks, setClicks] = useState<ClickRow[]>([]);

  const [editingVenue, setEditingVenue] = useState<AdminVenueRow | null | undefined>(
    undefined
  );
  const [venueFeaturedOnly, setVenueFeaturedOnly] = useState(false);
  const [editingArticle, setEditingArticle] = useState<
    AdminArticleRow | null | undefined
  >(undefined);

  const isAdmin = session?.user?.app_metadata?.role === "admin";

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadAll = useCallback(async () => {
    setLoadingData(true);
    const supabase = getSupabaseBrowserClient();
    const [vRes, aRes, bRes, pRes, cRes] = await Promise.all([
      supabase.from("venues").select("*").order("created_at", { ascending: false }),
      supabase
        .from("articles")
        .select("*")
        .order("published_at", { ascending: false }),
      supabase
        .from("booking_inquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      supabase
        .from("partner_submissions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      supabase
        .from("affiliate_clicks")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200),
    ]);

    setVenues((vRes.data ?? []) as AdminVenueRow[]);
    setArticles((aRes.data ?? []) as AdminArticleRow[]);
    setBookings((bRes.data ?? []) as BookingRow[]);
    setPartners((pRes.data ?? []) as PartnerRow[]);
    setClicks((cRes.data ?? []) as ClickRow[]);
    setLoadingData(false);
  }, []);

  useEffect(() => {
    if (session && isAdmin) {
      void loadAll();
    }
  }, [session, isAdmin, loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setAuthError(null);
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSigningIn(false);
    if (error) {
      setAuthError("이메일 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  const handleLogout = async () => {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
  };

  const updateBookingStatus = async (
    id: string,
    status: "pending" | "confirmed" | "cancelled"
  ) => {
    const supabase = getSupabaseBrowserClient();
    await supabase.from("booking_inquiries").update({ status }).eq("id", id);
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const updatePartnerStatus = async (
    id: string,
    status: "pending" | "reviewed" | "approved" | "rejected"
  ) => {
    const supabase = getSupabaseBrowserClient();
    await supabase.from("partner_submissions").update({ status }).eq("id", id);
    setPartners((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const toggleVenueFeatured = async (v: AdminVenueRow) => {
    const next = !v.is_featured;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase
      .from("venues")
      .update({ is_featured: next })
      .eq("id", v.id);
    if (!error) {
      setVenues((prev) =>
        prev.map((item) =>
          item.id === v.id ? { ...item, is_featured: next } : item
        )
      );
    }
  };

  const deleteVenue = async (id: string) => {
    if (!confirm("정말 이 업체를 삭제하시겠습니까?")) return;
    const supabase = getSupabaseBrowserClient();
    await supabase.from("venues").delete().eq("id", id);
    setVenues((prev) => prev.filter((v) => v.id !== id));
  };

  const deleteArticle = async (id: string) => {
    if (!confirm("정말 이 매거진 아티클을 삭제하시겠습니까?")) return;
    const supabase = getSupabaseBrowserClient();
    await supabase.from("articles").delete().eq("id", id);
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const venueNameById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const v of venues) {
      map[v.id] = pickLocalized(v.name, "ko", v.slug);
    }
    return map;
  }, [venues]);

  const clicksByChannel = useMemo(() => {
    const counts: Record<string, number> = {
      affiliate: 0,
      line: 0,
      whatsapp: 0,
      kakao: 0,
      maps: 0,
    };
    for (const c of clicks) {
      counts[c.channel] = (counts[c.channel] ?? 0) + 1;
    }
    return counts;
  }, [clicks]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] text-sm text-zinc-500">
        관리자 세션을 확인 중입니다...
      </div>
    );
  }

  // Login Gate
  if (!session || !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-4">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <Link href="/ko" className="text-2xl font-bold tracking-tight">
              pattaya<span className="text-[#d94e34]">25</span>
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-600">
              <Lock className="h-3 w-3" />
              Admin
            </span>
          </div>

          <h1 className="mt-6 text-xl font-bold text-zinc-900">
            관리자 로그인
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Supabase 관리자 계정으로 로그인해 매장·매거진·예약 내역을
            관리하세요.
          </p>

          {session && !isAdmin && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              현재 로그인된 계정에 관리자 권한(`app_metadata.role = admin`)이
              없습니다.
              <button
                type="button"
                onClick={handleLogout}
                className="ml-2 font-bold underline"
              >
                로그아웃
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                관리자 이메일
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                비밀번호
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900 focus:bg-white"
              />
            </div>

            {authError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="btn-ink w-full rounded-xl py-3 text-sm font-semibold disabled:opacity-60"
            >
              {signingIn ? "로그인 중..." : "관리자 대시보드 입장"}
            </button>
          </form>

          <div className="mt-6 border-t border-zinc-100 pt-4 text-center">
            <Link
              href="/ko"
              className="text-xs font-medium text-zinc-500 hover:text-zinc-900"
            >
              ← pattaya25 사이트로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const pendingPartners = partners.filter((p) => p.status === "pending").length;

  const navTabs: {
    id: AdminTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: "overview",
      label: "개요 & 클릭 통계",
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      id: "bookings",
      label: "예약 신청 관리",
      icon: <CalendarCheck className="h-4 w-4" />,
      badge: pendingBookings,
    },
    {
      id: "partners",
      label: "입점 신청 관리",
      icon: <Handshake className="h-4 w-4" />,
      badge: pendingPartners,
    },
    {
      id: "venues",
      label: `업체 관리 (${venues.length})`,
      icon: <MapPin className="h-4 w-4" />,
    },
    {
      id: "articles",
      label: `매거진 관리 (${articles.length})`,
      icon: <BookOpen className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-zinc-900">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/ko" className="text-xl font-bold tracking-tight">
              pattaya<span className="text-[#d94e34]">25</span>
            </Link>
            <span className="rounded-md bg-zinc-900 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAll()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`}
              />
              새로고침
            </button>
            <Link
              href="/ko"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              사이트 보기
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1 rounded-2xl border border-zinc-200 bg-white p-2.5">
            {navTabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        active
                          ? "bg-[#d94e34] text-white"
                          : "bg-[#fdf2f0] text-[#c03e26]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-500">
            <p className="font-semibold text-zinc-800">로그인 계정</p>
            <p className="mt-1 truncate">{session.user.email}</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-6 lg:col-span-9">
          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <p className="text-xs font-semibold text-zinc-500">
                    등록 업체 수
                  </p>
                  <p className="mt-2 text-3xl font-bold text-zinc-900">
                    {venues.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <p className="text-xs font-semibold text-zinc-500">
                    매거진 아티클
                  </p>
                  <p className="mt-2 text-3xl font-bold text-zinc-900">
                    {articles.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <p className="text-xs font-semibold text-zinc-500">
                    대기중 예약 신청
                  </p>
                  <p className="mt-2 text-3xl font-bold text-[#d94e34]">
                    {pendingBookings}
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <p className="text-xs font-semibold text-zinc-500">
                    제휴·메신저 총 클릭
                  </p>
                  <p className="mt-2 text-3xl font-bold text-zinc-900">
                    {clicks.length}
                  </p>
                </div>
              </div>

              {/* Channel Click Breakdown */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-base font-bold text-zinc-900">
                  채널별 제휴·메신저 클릭 현황
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {Object.entries(clicksByChannel).map(([channel, count]) => (
                    <div
                      key={channel}
                      className="rounded-xl border border-zinc-100 bg-[#faf9f6] p-3.5 text-center"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        {channel}
                      </p>
                      <p className="mt-1 text-2xl font-bold text-zinc-900">
                        {count}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setTab("venues");
                    setEditingVenue(null);
                  }}
                  className="btn-coral inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <Plus className="h-4 w-4" />새 업체 등록
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("articles");
                    setEditingArticle(null);
                  }}
                  className="btn-ink inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <Plus className="h-4 w-4" />새 매거진 기사 작성
                </button>
              </div>
            </>
          )}

          {/* BOOKINGS TAB */}
          {tab === "bookings" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-bold text-zinc-900">
                예약 신청 내역 ({bookings.length})
              </h2>
              {bookings.length === 0 ? (
                <p className="mt-6 text-sm text-zinc-500">
                  아직 접수된 예약 신청이 없습니다. 업체 상세 페이지에서 테스트
                  예약을 넣어보시면 여기에 실시간으로 표시됩니다.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-[#faf9f6] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-zinc-900">
                            {venueNameById[b.venue_id] ?? "매장"}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold uppercase text-zinc-600 ring-1 ring-zinc-200">
                            {b.locale}
                          </span>
                          <span className="text-xs text-zinc-500">
                            {b.check_out_date
                              ? `${b.visit_date} ~ ${b.check_out_date} 숙박`
                              : `${b.visit_date} ${b.visit_time ?? ""}`}{" "}
                            · {b.party_size}명
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-zinc-700">
                          {b.customer_name} ·{" "}
                          <strong className="uppercase">
                            {b.contact_channel}
                          </strong>
                          : {b.contact_handle}
                        </p>
                        {b.selected_course && (
                          <p className="mt-1 text-xs font-semibold text-[#c03e26]">
                            코스: {b.selected_course}
                            {b.estimated_total_thb
                              ? ` · 예상 ฿${b.estimated_total_thb.toLocaleString()}`
                              : ""}
                          </p>
                        )}
                        {b.notes && (
                          <p className="mt-1 text-xs text-zinc-500">
                            메모: {b.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={b.status}
                          onChange={(e) =>
                            void updateBookingStatus(
                              b.id,
                              e.target.value as
                                | "pending"
                                | "confirmed"
                                | "cancelled"
                            )
                          }
                          className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800"
                        >
                          <option value="pending">대기중 (Pending)</option>
                          <option value="confirmed">확정 (Confirmed)</option>
                          <option value="cancelled">취소 (Cancelled)</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PARTNERS TAB */}
          {tab === "partners" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-bold text-zinc-900">
                사장님 입점 신청 내역 ({partners.length})
              </h2>
              {partners.length === 0 ? (
                <p className="mt-6 text-sm text-zinc-500">
                  아직 접수된 입점 신청이 없습니다.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {partners.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-zinc-200 bg-[#faf9f6] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-bold text-zinc-900">
                              {p.business_name}
                            </span>
                            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#d94e34] ring-1 ring-zinc-200">
                              {p.partnership_tier}
                            </span>
                            <span className="text-xs text-zinc-500">
                              {p.area} · {p.category}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-zinc-700">
                            담당자: {p.contact_name} ({p.contact_channel}:{" "}
                            {p.contact_handle})
                          </p>
                          {p.description && (
                            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                              {p.description}
                            </p>
                          )}
                        </div>

                        <select
                          value={p.status}
                          onChange={(e) =>
                            void updatePartnerStatus(
                              p.id,
                              e.target.value as
                                | "pending"
                                | "reviewed"
                                | "approved"
                                | "rejected"
                            )
                          }
                          className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800"
                        >
                          <option value="pending">접수됨 (Pending)</option>
                          <option value="reviewed">검토중 (Reviewed)</option>
                          <option value="approved">승인 (Approved)</option>
                          <option value="rejected">반려 (Rejected)</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VENUES TAB */}
          {tab === "venues" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-bold text-zinc-900">
                    등록 업체 목록 ({venues.length})
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf2f0] px-3 py-1 text-xs font-bold text-[#c03e26]">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    메인 노출 선택: {venues.filter((v) => v.is_featured).length} / 9개
                  </span>
                  <button
                    type="button"
                    onClick={() => setVenueFeaturedOnly((p) => !p)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      venueFeaturedOnly
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    {venueFeaturedOnly ? "메인 노출만 보는 중" : "메인 노출만 보기"}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingVenue(null)}
                  className="btn-coral inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <Plus className="h-4 w-4" />새 업체 등록
                </button>
              </div>

              <div className="space-y-3">
                {(venueFeaturedOnly
                  ? venues.filter((v) => v.is_featured)
                  : venues
                ).map((v) => (
                  <div
                    key={v.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-[#faf9f6] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={v.cover_image_url}
                        alt={pickLocalized(v.name, "ko")}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-zinc-900">
                            {pickLocalized(v.name, "ko")}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
                            {v.booking_mode === "direct_promo"
                              ? "단순 홍보"
                              : "예약 대행"}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
                            {v.status}
                          </span>
                          {v.is_partner && (
                            <span className="rounded-md bg-[#fdf2f0] px-2 py-0.5 text-[11px] font-bold text-[#c03e26]">
                              VIP
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {v.area} · {v.category} · /{v.slug}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {(v.visible_locales ?? []).map((loc) => (
                            <span
                              key={loc}
                              className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] font-bold text-white"
                            >
                              {LOCALE_META[loc as Locale]?.short ?? loc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void toggleVenueFeatured(v)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          v.is_featured
                            ? "border-[#d94e34] bg-[#fdf2f0] text-[#c03e26]"
                            : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            v.is_featured ? "fill-current" : ""
                          }`}
                        />
                        {v.is_featured ? "메인 노출 중" : "메인 노출"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingVenue(v)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteVenue(v.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        삭제
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ARTICLES TAB */}
          {tab === "articles" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-zinc-900">
                  매거진 아티클 목록 ({articles.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="btn-coral inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <Plus className="h-4 w-4" />새 기사 작성
                </button>
              </div>

              <div className="space-y-3">
                {articles.map((a) => (
                  <div
                    key={a.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-[#faf9f6] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={a.cover_image_url}
                        alt={pickLocalized(a.title, "ko")}
                        className="h-14 w-20 rounded-lg object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-zinc-900">
                            {pickLocalized(a.title, "ko")}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#d94e34] ring-1 ring-zinc-200">
                            {a.theme}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
                            {a.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {a.author_name} · 블록 {a.body_blocks.length}개 · /
                          {a.slug}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {(a.visible_locales ?? []).map((loc) => (
                            <span
                              key={loc}
                              className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] font-bold text-white"
                            >
                              {LOCALE_META[loc as Locale]?.short ?? loc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/ko/magazine/${a.slug}`}
                        target="_blank"
                        className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                      >
                        보기
                      </Link>
                      <button
                        type="button"
                        onClick={() => setEditingArticle(a)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteArticle(a.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        삭제
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {editingVenue !== undefined && (
        <VenueFormModal
          venue={editingVenue}
          onClose={() => setEditingVenue(undefined)}
          onSaved={() => {
            setEditingVenue(undefined);
            void loadAll();
          }}
        />
      )}

      {editingArticle !== undefined && (
        <ArticleFormModal
          article={editingArticle}
          venues={venues}
          onClose={() => setEditingArticle(undefined)}
          onSaved={() => {
            setEditingArticle(undefined);
            void loadAll();
          }}
        />
      )}
    </div>
  );
}
