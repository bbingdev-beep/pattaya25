"use client";

import { useState } from "react";
import { Plus, Save, Trash2, X } from "lucide-react";
import {
  LOCALES,
  LOCALE_META,
  pickLocalized,
  type Locale,
  type LocalizedText,
} from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import type { Article, ArticleBodyBlock, Venue } from "@/lib/types";
import { VisibleLocalesSelector } from "./VisibleLocalesSelector";
import { ImageUploadField } from "./ImageUploadField";

export interface AdminArticleRow extends Article {
  status: "draft" | "published" | "archived";
}

const THEMES = [
  "tonight",
  "nightlife",
  "dining",
  "wellness",
  "day-trip",
  "local-guide",
] as const;

export function ArticleFormModal({
  article,
  venues,
  onClose,
  onSaved,
}: {
  article: AdminArticleRow | null;
  venues: Venue[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEdit = Boolean(article);
  const [activeLang, setActiveLang] = useState<Locale>("ko");

  const [slug, setSlug] = useState(article?.slug ?? "");
  const [visibleLocales, setVisibleLocales] = useState<Locale[]>(
    article?.visible_locales ?? []
  );
  const [theme, setTheme] = useState<string>(article?.theme ?? "local-guide");
  const [status, setStatus] = useState<"draft" | "published" | "archived">(
    article?.status ?? "published"
  );
  const [authorName, setAuthorName] = useState(
    article?.author_name ?? "pattaya25 Editorial"
  );
  const [readTime, setReadTime] = useState(article?.read_time_minutes ?? 4);
  const [isFeatured, setIsFeatured] = useState(article?.is_featured ?? false);
  const [showAds, setShowAds] = useState(article?.show_ads ?? true);
  const [coverImageUrl, setCoverImageUrl] = useState(
    article?.cover_image_url ??
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1600&q=80"
  );

  const [title, setTitle] = useState<LocalizedText>(article?.title ?? {});
  const [subtitle, setSubtitle] = useState<LocalizedText>(
    article?.subtitle ?? {}
  );
  const [excerpt, setExcerpt] = useState<LocalizedText>(article?.excerpt ?? {});
  const [blocks, setBlocks] = useState<ArticleBodyBlock[]>(
    article?.body_blocks ?? [
      { type: "paragraph", content: { ko: "", en: "" } },
    ]
  );

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const addBlock = (
    type: "heading" | "paragraph" | "quote" | "image" | "venue_embed"
  ) => {
    if (type === "venue_embed") {
      const defaultSlug = venues[0]?.slug ?? "";
      setBlocks((prev) => [
        ...prev,
        { type: "venue_embed", venue_slug: defaultSlug, editor_note: {} },
      ]);
    } else if (type === "image") {
      setBlocks((prev) => [...prev, { type: "image", url: "", caption: {} }]);
    } else {
      setBlocks((prev) => [...prev, { type, content: {} }]);
    }
  };

  const removeBlock = (index: number) => {
    setBlocks((prev) => prev.filter((_, i) => i !== index));
  };

  const updateTextBlock = (index: number, value: string) => {
    setBlocks((prev) =>
      prev.map((block, i) => {
        if (
          i !== index ||
          (block.type !== "heading" &&
            block.type !== "paragraph" &&
            block.type !== "quote")
        )
          return block;
        return {
          ...block,
          content: { ...block.content, [activeLang]: value },
        };
      })
    );
  };

  const updateImageBlockUrl = (index: number, url: string) => {
    setBlocks((prev) =>
      prev.map((block, i) => {
        if (i !== index || block.type !== "image") return block;
        return { ...block, url };
      })
    );
  };

  const updateImageBlockCaption = (index: number, value: string) => {
    setBlocks((prev) =>
      prev.map((block, i) => {
        if (i !== index || block.type !== "image") return block;
        return {
          ...block,
          caption: { ...(block.caption ?? {}), [activeLang]: value },
        };
      })
    );
  };

  const updateVenueBlockSlug = (index: number, venueSlug: string) => {
    setBlocks((prev) =>
      prev.map((block, i) => {
        if (i !== index || block.type !== "venue_embed") return block;
        return { ...block, venue_slug: venueSlug };
      })
    );
  };

  const updateVenueBlockNote = (index: number, value: string) => {
    setBlocks((prev) =>
      prev.map((block, i) => {
        if (i !== index || block.type !== "venue_embed") return block;
        return {
          ...block,
          editor_note: { ...(block.editor_note ?? {}), [activeLang]: value },
        };
      })
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (visibleLocales.length === 0) {
      setErrorMsg("노출 언어를 최소 1개 이상 선택해 주세요.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);

    const payload = {
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      visible_locales: visibleLocales,
      theme,
      status,
      author_name: authorName.trim(),
      read_time_minutes: Number(readTime) || 4,
      is_featured: isFeatured,
      show_ads: showAds,
      cover_image_url: coverImageUrl.trim(),
      title,
      subtitle,
      excerpt,
      body_blocks: blocks,
      updated_at: new Date().toISOString(),
    };

    const supabase = getSupabaseBrowserClient();
    let articleId = article?.id;

    if (isEdit && articleId) {
      const { error } = await supabase
        .from("articles")
        .update(payload)
        .eq("id", articleId);
      if (error) {
        setSaving(false);
        setErrorMsg(error.message);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from("articles")
        .insert(payload)
        .select("id")
        .single();
      if (error || !data) {
        setSaving(false);
        setErrorMsg(error?.message ?? "아티클 저장에 실패했습니다.");
        return;
      }
      articleId = data.id;
    }

    // Sync article_venues links based on embedded venue blocks
    if (articleId) {
      const embeddedSlugs = Array.from(
        new Set(
          blocks
            .filter(
              (b): b is Extract<ArticleBodyBlock, { type: "venue_embed" }> =>
                b.type === "venue_embed" && Boolean(b.venue_slug)
            )
            .map((b) => b.venue_slug)
        )
      );

      await supabase
        .from("article_venues")
        .delete()
        .eq("article_id", articleId);

      const linkRows = embeddedSlugs
        .map((s, idx) => {
          const found = venues.find((v) => v.slug === s);
          return found
            ? { article_id: articleId, venue_id: found.id, sort_order: idx + 1 }
            : null;
        })
        .filter(Boolean);

      if (linkRows.length > 0) {
        await supabase.from("article_venues").insert(linkRows);
      }
    }

    setSaving(false);
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 className="text-lg font-bold text-zinc-900">
            {isEdit ? "매거진 아티클 수정" : "새 매거진 아티클 작성"}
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
          <VisibleLocalesSelector
            value={visibleLocales}
            onChange={setVisibleLocales}
          />

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                Slug (URL) *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="pattaya-weekend-guide"
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                테마
              </label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
              >
                {THEMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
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
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <ImageUploadField
                label="커버 이미지"
                folder="articles"
                value={coverImageUrl}
                onChange={setCoverImageUrl}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-700">
                에디터명 / 읽기(분)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={readTime}
                  onChange={(e) => setReadTime(Number(e.target.value))}
                  className="w-16 rounded-xl border border-zinc-200 bg-[#faf9f6] px-2 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#d94e34]"
              />
              메인 히어로 대표 아티클로 노출 (Featured)
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700">
              <input
                type="checkbox"
                checked={showAds}
                onChange={(e) => setShowAds(e.target.checked)}
                className="h-4 w-4 accent-[#d94e34]"
              />
              구글 애드센스 광고 허용 (밤문화 기사는 체크 해제 권장)
            </label>
          </div>

          {/* Language Switcher for Title + Body Blocks */}
          <div className="rounded-xl border border-zinc-200 bg-[#faf9f6] p-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                편집 언어 선택 (제목 + 본문 블록 동시 전환)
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
                  제목 ({LOCALE_META[activeLang].short}) *
                </label>
                <input
                  type="text"
                  required={activeLang === "ko" || activeLang === "en"}
                  value={title[activeLang] ?? ""}
                  onChange={(e) =>
                    setTitle((prev) => ({ ...prev, [activeLang]: e.target.value }))
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-700">
                  부제목 ({LOCALE_META[activeLang].short})
                </label>
                <input
                  type="text"
                  value={subtitle[activeLang] ?? ""}
                  onChange={(e) =>
                    setSubtitle((prev) => ({
                      ...prev,
                      [activeLang]: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-700">
                  요약 발췌 ({LOCALE_META[activeLang].short})
                </label>
                <textarea
                  rows={2}
                  value={excerpt[activeLang] ?? ""}
                  onChange={(e) =>
                    setExcerpt((prev) => ({
                      ...prev,
                      [activeLang]: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Body Blocks Editor */}
            <div className="mt-5 border-t border-zinc-200 pt-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                  본문 블록 ({blocks.length}개)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => addBlock("heading")}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                  >
                    <Plus className="h-3 w-3" /> 소제목
                  </button>
                  <button
                    type="button"
                    onClick={() => addBlock("paragraph")}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                  >
                    <Plus className="h-3 w-3" /> 본문 문단
                  </button>
                  <button
                    type="button"
                    onClick={() => addBlock("quote")}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                  >
                    <Plus className="h-3 w-3" /> 인용구
                  </button>
                  <button
                    type="button"
                    onClick={() => addBlock("image")}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:border-zinc-400"
                  >
                    <Plus className="h-3 w-3" /> 이미지
                  </button>
                  <button
                    type="button"
                    onClick={() => addBlock("venue_embed")}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#d94e34] bg-[#fdf2f0] px-2.5 py-1 text-xs font-semibold text-[#c03e26]"
                  >
                    <Plus className="h-3 w-3" /> 매장 카드 삽입
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {blocks.map((block, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-200 bg-white p-3.5"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#d94e34]">
                        #{idx + 1} · {block.type}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeBlock(idx)}
                        className="text-zinc-400 hover:text-red-600"
                        title="블록 삭제"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {block.type === "venue_embed" ? (
                      <div className="space-y-2">
                        <select
                          value={block.venue_slug}
                          onChange={(e) =>
                            updateVenueBlockSlug(idx, e.target.value)
                          }
                          className="w-full rounded-lg border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-sm"
                        >
                          {venues.map((v) => (
                            <option key={v.id} value={v.slug}>
                              {pickLocalized(v.name, "ko")} ({v.slug})
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={block.editor_note?.[activeLang] ?? ""}
                          onChange={(e) =>
                            updateVenueBlockNote(idx, e.target.value)
                          }
                          placeholder={`에디터 팁 (${LOCALE_META[activeLang].short})`}
                          className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-xs"
                        />
                      </div>
                    ) : block.type === "image" ? (
                      <div className="space-y-2">
                        <ImageUploadField
                          label="본문 이미지"
                          folder="articles"
                          value={block.url}
                          onChange={(url) => updateImageBlockUrl(idx, url)}
                        />
                        <input
                          type="text"
                          value={block.caption?.[activeLang] ?? ""}
                          onChange={(e) =>
                            updateImageBlockCaption(idx, e.target.value)
                          }
                          placeholder={`이미지 캡션 (${LOCALE_META[activeLang].short})`}
                          className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-xs"
                        />
                      </div>
                    ) : block.type === "heading" ||
                      block.type === "paragraph" ||
                      block.type === "quote" ? (
                      <textarea
                        rows={block.type === "heading" ? 1 : 3}
                        value={block.content[activeLang] ?? ""}
                        onChange={(e) => updateTextBlock(idx, e.target.value)}
                        placeholder={`${block.type} 내용 (${LOCALE_META[activeLang].short})`}
                        className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm"
                      />
                    ) : (
                      <div className="rounded-lg border border-zinc-200 bg-[#faf9f6] px-3 py-2 text-xs text-zinc-600">
                        구조화 리치 블록 (<strong>{block.type}</strong> ·{" "}
                        {block.items.length}개 항목) — 저장 시 그대로 유지됩니다.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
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
