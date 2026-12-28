import { NextResponse } from "next/server";

interface NotifyBookingBody {
  venueName?: string;
  venueSlug?: string;
  locale?: string;
  customerName?: string;
  contactChannel?: string;
  contactHandle?: string;
  visitDate?: string;
  checkOutDate?: string | null;
  visitTime?: string;
  partySize?: number;
  selectedCourse?: string | null;
  estimatedTotalThb?: number | null;
  notes?: string | null;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { ok: false, skipped: true, reason: "Telegram env vars not configured" },
      { status: 200 }
    );
  }

  let body: NotifyBookingBody;
  try {
    body = (await request.json()) as NotifyBookingBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const venueName = escapeHtml(String(body.venueName ?? "매장"));
  const customerName = escapeHtml(String(body.customerName ?? "-"));
  const channel = escapeHtml(String(body.contactChannel ?? "-").toUpperCase());
  const handle = escapeHtml(String(body.contactHandle ?? "-"));
  const visitDate = escapeHtml(String(body.visitDate ?? "-"));
  const checkOutDate = body.checkOutDate
    ? escapeHtml(String(body.checkOutDate))
    : null;
  const visitTime = escapeHtml(String(body.visitTime ?? ""));
  const partySize = Number(body.partySize) || 1;
  const locale = escapeHtml(String(body.locale ?? "ko").toUpperCase());

  const lines: string[] = [
    `🔔 <b>[pattaya25 새 예약 신청]</b>`,
    ``,
    `🏨 <b>매장:</b> ${venueName}`,
    `🌐 <b>언어:</b> ${locale}`,
    `👤 <b>예약자:</b> ${customerName}`,
    `💬 <b>연락처:</b> [${channel}] <code>${handle}</code>`,
    checkOutDate
      ? `📅 <b>숙박:</b> ${visitDate} 체크인 ~ ${checkOutDate} 체크아웃`
      : `📅 <b>방문일시:</b> ${visitDate}${visitTime ? ` ${visitTime}` : ""}`,
    `👥 <b>인원:</b> ${partySize}명`,
  ];

  if (body.selectedCourse) {
    const course = escapeHtml(String(body.selectedCourse));
    const total =
      body.estimatedTotalThb && Number(body.estimatedTotalThb) > 0
        ? ` (예상 ฿${Number(body.estimatedTotalThb).toLocaleString()})`
        : "";
    lines.push(`✨ <b>코스:</b> ${course}${total}`);
  }

  if (body.notes && String(body.notes).trim()) {
    lines.push(`📝 <b>요청사항:</b> ${escapeHtml(String(body.notes).trim())}`);
  }

  lines.push(``, `👉 <a href="https://pattaya25.com/admin">관리자 페이지에서 확인하기</a>`);

  try {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: lines.join("\n"),
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      console.error("Telegram API error:", errText);
      return NextResponse.json({ ok: false, error: "Telegram API error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram notify failed:", err);
    return NextResponse.json({ ok: false, error: "Network error" }, { status: 500 });
  }
}
