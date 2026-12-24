"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

/** pattaya25 공식 문의 계정 */
const KAKAO_ID = "pattaya25";
const LINE_ID = "pattaya00025";
const WHATSAPP_ID = "pattaya25";

const TEXT: Record<
  Locale,
  { title: string; kakao: string; line: string; copied: string; failed: string }
> = {
  ko: {
    title: "메신저로 예약 문의",
    kakao: "카카오톡",
    line: "라인",
    copied: "카카오톡 ID를 복사했습니다. 카카오톡 → 친구 추가 → ID로 추가에 붙여넣어 주세요.",
    failed: "카카오톡 → 친구 추가 → ID로 추가에서 아래 ID를 검색해 주세요.",
  },
  en: {
    title: "Ask about booking by messenger",
    kakao: "KakaoTalk",
    line: "LINE",
    copied: "KakaoTalk ID copied. In KakaoTalk, choose Add Friend → Add by ID and paste it.",
    failed: "In KakaoTalk, choose Add Friend → Add by ID and search the ID below.",
  },
  th: {
    title: "สอบถามการจองผ่านแชท",
    kakao: "KakaoTalk",
    line: "LINE",
    copied: "คัดลอก KakaoTalk ID แล้ว เปิด KakaoTalk → เพิ่มเพื่อน → เพิ่มด้วย ID แล้ววาง",
    failed: "เปิด KakaoTalk → เพิ่มเพื่อน → เพิ่มด้วย ID แล้วค้นหา ID ด้านล่าง",
  },
  ja: {
    title: "メッセンジャーで予約のお問い合わせ",
    kakao: "カカオトーク",
    line: "LINE",
    copied: "カカオトークIDをコピーしました。友だち追加 → ID検索に貼り付けてください。",
    failed: "カカオトークの友だち追加 → ID検索で下記のIDを検索してください。",
  },
  zh: {
    title: "通过聊天软件咨询预订",
    kakao: "KakaoTalk",
    line: "LINE",
    copied: "已复制KakaoTalk ID。请在KakaoTalk中选择添加好友 → 按ID添加并粘贴。",
    failed: "请在KakaoTalk中选择添加好友 → 按ID添加，搜索下方ID。",
  },
};

const BUTTON =
  "flex flex-col items-center justify-center gap-1.5 rounded-xl border py-3 text-xs font-bold transition";

export function MessengerInquiryButtons({
  locale,
  venueName,
  onClick,
}: {
  locale: Locale;
  venueName: string;
  onClick: (channel: "kakao" | "line" | "whatsapp") => void;
}) {
  const t = TEXT[locale];
  const [notice, setNotice] = useState<string | null>(null);
  const whatsappText = encodeURIComponent(
    `[pattaya25] Hi! I'd like to book ${venueName}.`
  );

  // 카카오톡은 개인 ID로 바로 여는 링크가 없어 ID를 복사해 안내한다.
  const handleKakao = async () => {
    onClick("kakao");
    try {
      await navigator.clipboard.writeText(KAKAO_ID);
      setNotice(t.copied);
    } catch {
      setNotice(t.failed);
    }
  };

  return (
    <div className="space-y-2.5 border-y border-zinc-100 py-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
        {t.title}
      </p>
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={handleKakao}
          className={`${BUTTON} border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100`}
        >
          <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#FEE500" />
            <path
              fill="#191600"
              d="M16 8c-5 0-9 3.1-9 7 0 2.500 1.700 4.700 4.200 5.900l-.9 3.300c-.1.3.200.5.500.3l3.900-2.600c.4 0 .9.1 1.3.1 5 0 9-3.100 9-7s-4-7-9-7z"
            />
          </svg>
          {t.kakao}
        </button>
        <a
          href={`https://line.me/ti/p/~${LINE_ID}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onClick("line")}
          className={`${BUTTON} border-[#06c755]/30 bg-[#06c755]/10 text-[#047a33] hover:bg-[#06c755]/20`}
        >
          <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#06C755" />
            <path
              fill="#fff"
              d="M16 7.500c-5.200 0-9.500 3.400-9.500 7.600 0 3.800 3.400 7 7.900 7.500.7.2.7.5.6 1.100l-.2 1.100c0 .3.1.8.9.4s4.600-2.700 6.300-4.700c1.700-1.700 2.500-3.400 2.500-5.400 0-4.200-3.800-7.600-8.500-7.600z"
            />
            <text
              x="16"
              y="17.500"
              textAnchor="middle"
              fontSize="6"
              fontWeight="800"
              fontFamily="Arial, sans-serif"
              fill="#06C755"
            >
              LINE
            </text>
          </svg>
          {t.line}
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_ID}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onClick("whatsapp")}
          className={`${BUTTON} border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100`}
        >
          <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#25D366" />
            <path
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              d="M16 7a9 9 0 0 0-7.8 13.500L7 25l4.6-1.200A9 9 0 1 0 16 7z"
            />
            <path
              fill="#fff"
              d="M12.900 11.800c.3-.3.900-.3 1.100.2l1 2.300c.1.3-.5 1-.7 1.200.9 1.800 2.200 3 4 3.900.3-.3.8-1.100 1.100-1.100l2.300 1.100c.3.200 0 1.400-.6 1.900-.7.6-1.700.9-3 .5-3.500-1-6.100-3.900-6.600-6-.3-1.700.6-3.100 1.400-4z"
            />
          </svg>
          WhatsApp
        </a>
      </div>
      {notice && (
        <p role="status" className="text-xs leading-relaxed text-zinc-700">
          {notice}
        </p>
      )}
      <p className="text-[11px] leading-relaxed text-zinc-500">
        KakaoTalk <span className="select-all font-semibold">{KAKAO_ID}</span>
        {" · "}LINE <span className="select-all font-semibold">{LINE_ID}</span>
        {" · "}WhatsApp{" "}
        <span className="select-all font-semibold">{WHATSAPP_ID}</span>
      </p>
    </div>
  );
}
