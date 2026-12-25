"use client";

import type { Locale } from "@/lib/i18n";

/** pattaya25 공식 문의 계정 */
const KAKAO_CHAT_URL = "https://open.kakao.com/o/sIzGa42i";
const LINE_ID = "pattaya00025";
const WHATSAPP_ID = "66809460220";

const TEXT: Record<
  Locale,
  { title: string; kakao: string; line: string }
> = {
  ko: {
    title: "메신저로 예약 문의",
    kakao: "카카오톡",
    line: "라인",
  },
  en: {
    title: "Ask about booking by messenger",
    kakao: "KakaoTalk",
    line: "LINE",
  },
  th: {
    title: "สอบถามการจองผ่านแชท",
    kakao: "KakaoTalk",
    line: "LINE",
  },
  ja: {
    title: "メッセンジャーで予約のお問い合わせ",
    kakao: "カカオトーク",
    line: "LINE",
  },
  zh: {
    title: "通过聊天软件咨询预订",
    kakao: "KakaoTalk",
    line: "LINE",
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
  const whatsappText = encodeURIComponent(
    `[pattaya25] Hi! I'd like to book ${venueName}.`
  );

  return (
    <div className="space-y-2.5 border-y border-zinc-100 py-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
        {t.title}
      </p>
      <div className="grid grid-cols-3 gap-2">
        <a
          href={KAKAO_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onClick("kakao")}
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
        </a>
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
    </div>
  );
}
