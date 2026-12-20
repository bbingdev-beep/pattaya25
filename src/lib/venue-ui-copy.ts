import type { Locale } from "./i18n";

export interface VenueModeCopy {
  share: string;
  qrCode: string;
  copyLink: string;
  copied: string;
  qrTitle: string;
  qrSubtitle: string;
  // Concierge (Type 1)
  conciergeBadge: string;
  directPromoBadge: string;
  thaiTimeLabel: string;
  openNow: string;
  closedNow: string;
  pickupLabel: string;
  defaultPickup: string;
  consultFirst: string;
  consultHint: string;
  consultModalTitle: string;
  consultModalSubtitle: string;
  flowTitle: string;
  flowBadges: [string, string, string];
  flowSteps: [string, string, string];
  selectCourseTitle: string;
  visitCourseTag: string;
  dateTimeTitle: string;
  estimatedTotal: string;
  noFeeNotice: string;
  notInstantNotice: string;
  submitReservation: string;
  // Direct Promo (Type 2)
  venueInfoBtn: string;
  callReserveBtn: string;
  mapDirectionsBtn: string;
  signatureMenuTitle: string;
  checkPriceInStore: string;
  directContactTitle: string;
  callNow: string;
  officialLink: string;
  spokenLanguages: string;
  publicInfoDisclaimer: string;
  partnerOwnerCta: string;
}

export const VENUE_MODE_COPY: Record<Locale, VenueModeCopy> = {
  ko: {
    share: "공유",
    qrCode: "QR",
    copyLink: "업체 링크 복사",
    copied: "복사됨!",
    qrTitle: "매장 QR 코드",
    qrSubtitle: "일행과 공유하거나 현지 이동 시 바로 열어보세요.",
    conciergeBadge: "pattaya25 예약 대행",
    directPromoBadge: "로컬 가이드",
    thaiTimeLabel: "태국 현지시간",
    openNow: "영업 중",
    closedNow: "영업시간 외",
    pickupLabel: "픽업 안내",
    defaultPickup: "직접 방문",
    consultFirst: "상담 먼저 하기",
    consultHint: "날짜 없이 상담 가능 · 상담 단계에서는 비용이 발생하지 않습니다",
    consultModalTitle: "pattaya25 무료 사전 상담",
    consultModalSubtitle:
      "원하시는 메신저로 바로 연결됩니다. 날짜·코스 미정이어도 편하게 문의하세요.",
    flowTitle: "pattaya25 안심 예약 프로세스",
    flowBadges: ["연락처 보호", "선결제 없음", "업체 확인 후 확정"],
    flowSteps: [
      "1. 코스·날짜 선택 및 요청",
      "2. 메신저로 가능 여부 안내",
      "3. 최종 확정 및 특전 적용",
    ],
    selectCourseTitle: "방문 코스를 선택하세요",
    visitCourseTag: "VISIT COURSE",
    dateTimeTitle: "방문 인원·날짜 및 연락처",
    estimatedTotal: "선택 인원 예상 합계",
    noFeeNotice: "상담만 시작해도 결제나 수수료는 발생하지 않습니다.",
    notInstantNotice:
      "요청 즉시 확정되는 예약이 아닙니다. 업체 가능 여부 확인 후 메신저로 최종 확정됩니다.",
    submitReservation: "방문예약 요청",
    venueInfoBtn: "매장 안내",
    callReserveBtn: "전화 예약",
    mapDirectionsBtn: "지도·길찾기",
    signatureMenuTitle: "대표 메뉴 & 하이라이트",
    checkPriceInStore: "가격·판매 여부는 매장에서 확인",
    directContactTitle: "업체 연락처 · 직접 방문 안내",
    callNow: "업체에 바로 전화하기",
    officialLink: "공식 채널 / 인스타그램",
    spokenLanguages: "이용 가능 언어",
    publicInfoDisclaimer:
      "Google 지도와 업체가 공개한 정보를 기준으로 안내합니다. 방문 전 최신 영업시간과 가격을 확인해 주세요.",
    partnerOwnerCta: "이 매장의 사장님이신가요? pattaya25 VIP 제휴 신청 →",
  },
  en: {
    share: "Share",
    qrCode: "QR",
    copyLink: "Copy Venue Link",
    copied: "Copied!",
    qrTitle: "Venue QR Code",
    qrSubtitle: "Scan to share with friends or show your driver in Pattaya.",
    conciergeBadge: "pattaya25 Concierge",
    directPromoBadge: "Local Guide",
    thaiTimeLabel: "Thailand Time",
    openNow: "Open Now",
    closedNow: "Outside Hours",
    pickupLabel: "Pickup",
    defaultPickup: "Direct Visit",
    consultFirst: "Consult First",
    consultHint: "Ask without picking a date · Zero fees at consultation",
    consultModalTitle: "Free Pre-Booking Consultation",
    consultModalSubtitle:
      "Chat directly with our Pattaya concierge on your preferred messenger.",
    flowTitle: "pattaya25 Protected Booking Flow",
    flowBadges: ["Privacy Protected", "No Prepayment", "Venue Confirmed"],
    flowSteps: [
      "1. Select course & request",
      "2. Concierge checks availability",
      "3. Confirmed with VIP perk",
    ],
    selectCourseTitle: "Select Your Course / Package",
    visitCourseTag: "VISIT COURSE",
    dateTimeTitle: "Guests, Date & Contact",
    estimatedTotal: "Estimated Total",
    noFeeNotice: "Starting a consultation or request incurs zero fees.",
    notInstantNotice:
      "Not an instant booking. Availability is verified with the venue and confirmed via messenger.",
    submitReservation: "Request Reservation",
    venueInfoBtn: "Guide",
    callReserveBtn: "Call Venue",
    mapDirectionsBtn: "Map & Directions",
    signatureMenuTitle: "Signature Menu & Highlights",
    checkPriceInStore: "Check latest price & availability in-store",
    directContactTitle: "Direct Contact & Visit Info",
    callNow: "Call Venue Directly",
    officialLink: "Official Website / Instagram",
    spokenLanguages: "Spoken Languages",
    publicInfoDisclaimer:
      "Information is compiled from Google Maps and public business listings. Please verify latest hours before visiting.",
    partnerOwnerCta: "Own this venue? Apply for pattaya25 VIP Partnership →",
  },
  th: {
    share: "แชร์",
    qrCode: "QR",
    copyLink: "คัดลอกลิงก์ร้าน",
    copied: "คัดลอกแล้ว!",
    qrTitle: "QR Code ของร้าน",
    qrSubtitle: "สแกนเพื่อแชร์กับเพื่อนหรือแสดงให้คนขับรถดู",
    conciergeBadge: "จองผ่าน pattaya25",
    directPromoBadge: "แนะนำโลคอล",
    thaiTimeLabel: "เวลาไทย",
    openNow: "เปิดอยู่",
    closedNow: "นอกเวลาทำการ",
    pickupLabel: "บริการรับส่ง",
    defaultPickup: "เดินทางเอง",
    consultFirst: "ปรึกษาก่อนจอง",
    consultHint: "สอบถามได้โดยยังไม่ระบุวัน · ไม่มีค่าใช้จ่ายในการปรึกษา",
    consultModalTitle: "ปรึกษาคอนเซียร์จ pattaya25 ฟรี",
    consultModalSubtitle:
      "แชทสอบถามคอร์สและคิวว่างผ่านเมสเซนเจอร์ที่คุณสะดวกได้เลย",
    flowTitle: "ขั้นตอนการจองกับ pattaya25",
    flowBadges: ["ปลอดภัย", "ไม่ต้องมัดจำ", "ยืนยันคิวจากร้าน"],
    flowSteps: [
      "1. เลือกคอร์สและวันเวลา",
      "2. ทีมงานเช็กคิวกับร้าน",
      "3. ยืนยันการจองพร้อมสิทธิพิเศษ",
    ],
    selectCourseTitle: "เลือกคอร์ส / แพ็กเกจ",
    visitCourseTag: "VISIT COURSE",
    dateTimeTitle: "จำนวนท่าน วันที่ และช่องทางติดต่อ",
    estimatedTotal: "ยอดรวมโดยประมาณ",
    noFeeNotice: "การปรึกษาและส่งคำขอจองไม่มีค่าธรรมเนียม",
    notInstantNotice:
      "ยังไม่ใช่การยืนยันทันที ทีมงานจะตรวจสอบคิวกับร้านและยืนยันกลับทางแชท",
    submitReservation: "ส่งคำขอจอง",
    venueInfoBtn: "ข้อมูลร้าน",
    callReserveBtn: "โทรจองร้าน",
    mapDirectionsBtn: "แผนที่ / นำทาง",
    signatureMenuTitle: "เมนูแนะนำและไฮไลต์",
    checkPriceInStore: "ตรวจสอบราคาและเมนูที่ร้านโดยตรง",
    directContactTitle: "ติดต่อร้านโดยตรงและข้อมูลการเดินทาง",
    callNow: "โทรหาร้านโดยตรง",
    officialLink: "เว็บไซต์ / Instagram ทางการ",
    spokenLanguages: "ภาษาที่รองรับ",
    publicInfoDisclaimer:
      "ข้อมูลอ้างอิงจาก Google Maps และข้อมูลสาธารณะของร้าน กรุณาตรวจสอบเวลาเปิด-ปิดล่าสุดก่อนเดินทาง",
    partnerOwnerCta: "เป็นเจ้าของร้านนี้? สมัครพันธมิตร VIP pattaya25 →",
  },
  ja: {
    share: "共有",
    qrCode: "QR",
    copyLink: "店舗リンクをコピー",
    copied: "コピーしました！",
    qrTitle: "店舗QRコード",
    qrSubtitle: "同行者への共有や現地での移動時にすぐ開けます。",
    conciergeBadge: "pattaya25 予約代行",
    directPromoBadge: "ローカルガイド",
    thaiTimeLabel: "タイ現地時間",
    openNow: "営業中",
    closedNow: "営業時間外",
    pickupLabel: "送迎案内",
    defaultPickup: "直接来店",
    consultFirst: "まずは無料で相談",
    consultHint: "日程未定でも相談OK・相談段階での費用は一切かかりません",
    consultModalTitle: "pattaya25 無料事前相談",
    consultModalSubtitle:
      "ご希望のメッセンジャーで現地コンシェルジュへ直接お問い合わせいただけます。",
    flowTitle: "pattaya25 安心予約フロー",
    flowBadges: ["連絡先保護", "事前決済不要", "店舗確認後に確定"],
    flowSteps: [
      "1. コース・日時を選んでリクエスト",
      "2. メッセンジャーで空き状況をご案内",
      "3. 最終確定＆特典を適用",
    ],
    selectCourseTitle: "コース・プランを選択してください",
    visitCourseTag: "VISIT COURSE",
    dateTimeTitle: "人数・日時・ご連絡先",
    estimatedTotal: "選択人数の合計目安",
    noFeeNotice: "ご相談・リクエスト送信だけでは料金や手数料は発生しません。",
    notInstantNotice:
      "即時確定ではありません。店舗の空き状況を確認後、メッセンジャーにて確定をご案内します。",
    submitReservation: "来店予約をリクエスト",
    venueInfoBtn: "店舗案内",
    callReserveBtn: "電話予約",
    mapDirectionsBtn: "地図・ルート",
    signatureMenuTitle: "看板メニュー＆ハイライト",
    checkPriceInStore: "最新価格・提供状況は店頭にてご確認ください",
    directContactTitle: "店舗への直接連絡・アクセス案内",
    callNow: "お店に直接電話する",
    officialLink: "公式サイト / Instagram",
    spokenLanguages: "対応言語",
    publicInfoDisclaimer:
      "Googleマップおよび店舗公開情報をもとに掲載しています。ご来店前に最新の営業時間をご確認ください。",
    partnerOwnerCta: "こちらの店舗オーナー様ですか？VIP提携のお申し込み →",
  },
  zh: {
    share: "分享",
    qrCode: "二维码",
    copyLink: "复制商户链接",
    copied: "已复制！",
    qrTitle: "商户二维码",
    qrSubtitle: "扫码分享给同行好友或向司机出示地址。",
    conciergeBadge: "pattaya25 专属代订",
    directPromoBadge: "本地指南",
    thaiTimeLabel: "泰国时间",
    openNow: "营业中",
    closedNow: "非营业时间",
    pickupLabel: "接送服务",
    defaultPickup: "自行前往",
    consultFirst: "先咨询再预订",
    consultHint: "未定日期也可咨询 · 咨询阶段零费用",
    consultModalTitle: "pattaya25 免费行前咨询",
    consultModalSubtitle: "选择常用聊天工具直接联系芭提雅本地礼宾。",
    flowTitle: "pattaya25 安心预订流程",
    flowBadges: ["隐私保护", "无需预付", "商户确认后生效"],
    flowSteps: [
      "1. 选择套餐与日期提交请求",
      "2. 礼宾核实档期并回复",
      "3. 最终确认并享专属礼遇",
    ],
    selectCourseTitle: "请选择体验套餐 / 项目",
    visitCourseTag: "VISIT COURSE",
    dateTimeTitle: "人数、日期与联系方式",
    estimatedTotal: "预计总计",
    noFeeNotice: "发起咨询或提交预约请求均不产生任何费用。",
    notInstantNotice:
      "提交后并非即时确认，需与商户核实档期后通过聊天工具最终确认。",
    submitReservation: "提交预约请求",
    venueInfoBtn: "商户介绍",
    callReserveBtn: "电话预约",
    mapDirectionsBtn: "地图导航",
    signatureMenuTitle: "招牌推荐与亮点",
    checkPriceInStore: "最新价格与供应情况请以门店为准",
    directContactTitle: "商户直连与到店指南",
    callNow: "直接致电门店",
    officialLink: "官网 / Instagram",
    spokenLanguages: "支持语言",
    publicInfoDisclaimer:
      "信息整理自 Google 地图及商户公开资料，出行前请核实最新营业时间。",
    partnerOwnerCta: "您是该门店负责人？申请 pattaya25 VIP 合作 →",
  },
};
