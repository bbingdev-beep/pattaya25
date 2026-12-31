export const LOCALES = ["en", "th", "ko", "ja", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ko";

export const LOCALE_META: Record<
  Locale,
  { label: string; short: string; nativeName: string; htmlLang: string }
> = {
  en: { label: "English", short: "EN", nativeName: "English", htmlLang: "en" },
  th: { label: "Thai", short: "TH", nativeName: "ไทย", htmlLang: "th" },
  ko: { label: "Korean", short: "KR", nativeName: "한국어", htmlLang: "ko" },
  ja: { label: "Japanese", short: "JP", nativeName: "日本語", htmlLang: "ja" },
  zh: { label: "Chinese", short: "CN", nativeName: "中文", htmlLang: "zh-CN" },
};

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export type LocalizedText = Partial<Record<Locale, string>>;

export function pickLocalized(
  text: LocalizedText | null | undefined,
  locale: Locale,
  fallback = ""
): string {
  if (!text) return fallback;
  return (
    text[locale] || text.en || text.ko || text.ja || text.th || text.zh || fallback
  );
}

export interface Dictionary {
  nav: {
    magazine: string;
    places: string;
    partner: string;
    bookNow: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaExplore: string;
    ctaPlaces: string;
    livePulse: string;
  };
  sections: {
    tonightPicks: string;
    tonightPicksSub: string;
    latestStories: string;
    latestStoriesSub: string;
    featuredVenues: string;
    featuredVenuesSub: string;
    viewAll: string;
    readStory: string;
    loadMore: string;
    minRead: string;
    partnerBannerTitle: string;
    partnerBannerSub: string;
    partnerBannerCta: string;
  };
  filters: {
    allAreas: string;
    allCategories: string;
    allTimes: string;
    day: string;
    night: string;
    both: string;
    partnerOnly: string;
    resultsCount: string;
    noResults: string;
    searchLabel: string;
    searchButton: string;
    searchClear: string;
    searchNoResults: string;
  };
  areas: Record<string, string>;
  categories: Record<string, string>;
  themes: Record<string, string>;
  venue: {
    openingHours: string;
    address: string;
    priceRange: string;
    openInMaps: string;
    bookSpecial: string;
    instantMessenger: string;
    requestBooking: string;
    editorPickInArticle: string;
    viewVenueDetail: string;
    relatedStories: string;
  };
  errorPage: { title: string; body: string; retry: string };
  booking: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    channel: string;
    handle: string;
    handlePlaceholder: string;
    date: string;
    checkIn: string;
    checkOut: string;
    nights: string;
    time: string;
    partySize: string;
    notes: string;
    notesPlaceholder: string;
    stayNotesPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    errorMessage: string;
  };
  partner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    businessName: string;
    businessNamePlaceholder: string;
    category: string;
    area: string;
    contactName: string;
    contactChannel: string;
    contactHandle: string;
    mapsUrl: string;
    socialUrl: string;
    photoUrls: string;
    photoUrlsHint: string;
    description: string;
    descriptionPlaceholder: string;
    tierLabel: string;
    tiers: {
      affiliate: { title: string; desc: string };
      free_listing: { title: string; desc: string };
      sponsored_feature: { title: string; desc: string };
    };
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
  };
  footer: {
    tagline: string;
    rights: string;
    navigation: string;
    languages: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    nav: {
      magazine: "Magazine",
      places: "Directory",
      partner: "List Your Venue",
      bookNow: "VIP Concierge",
    },
    hero: {
      eyebrow: "PATTAYA LOCAL MAGAZINE · ISSUE 25",
      titleLine1: "From Morning Sea",
      titleLine2: "to Midnight Skyline",
      subtitle:
        "Local Thai kitchens, seafood by the water, cafes, pool villas and the island of Koh Larn — places to eat, stay and explore in Pattaya, all in one guide.",
      ctaExplore: "Read the Featured Story",
      ctaPlaces: "Explore All Venues",
      livePulse: "Pattaya Nightlife & Day Concierge Live",
    },
    sections: {
      tonightPicks: "Tonight's Featured Story",
      tonightPicksSub: "Editorial routes with direct venue booking built right into the story",
      latestStories: "Magazine Stories",
      latestStoriesSub: "Insider guides written by Pattaya locals across day & night",
      featuredVenues: "Hot Venues Right Now",
      featuredVenuesSub: "Pattaya spots picked by pattaya25 editors",
      viewAll: "View All",
      readStory: "Read Story",
      loadMore: "Show more",
      minRead: "min read",
      partnerBannerTitle: "Own a Venue in Pattaya?",
      partnerBannerSub:
        "Reach Korean, Chinese, Thai, and global travelers through pattaya25 editorial stories and zero-friction VIP bookings.",
      partnerBannerCta: "Apply as a Partner",
    },
    filters: {
      allAreas: "All Areas",
      allCategories: "All Categories",
      allTimes: "Day & Night",
      day: "Daytime",
      night: "Nightlife",
      both: "All-Day",
      partnerOnly: "VIP Partner Deals Only",
      resultsCount: "venues",
      noResults: "No venues match your filters. Try clearing one of the filters.",
      searchLabel: "Search by venue name",
      searchButton: "Search",
      searchClear: "Clear search",
      searchNoResults: "No venue named “{q}” was found. Try a shorter part of the name.",
    },
    areas: {
      "walking-street": "Walking Street",
      "central-pattaya": "Central Pattaya",
      jomtien: "Jomtien",
      naklua: "Naklua",
      pratumnak: "Pratumnak Hill",
      "north-pattaya": "North Pattaya",
      "koh-larn": "Koh Larn",
      "east-pattaya": "East Pattaya",
      sattahip: "Sattahip & Na Jomtien",
      sriracha: "Si Racha",
    },
    categories: {
      nightlife: "Nightclub & Bar",
      ktv: "KTV & Karaoke",
      rooftop: "Rooftop Lounge",
      restaurant: "Western & Dining",
      "korean-restaurant": "Korean Restaurant",
      "thai-restaurant": "Thai Restaurant",
      seafood: "Seafood",
      "japanese-restaurant": "Japanese Restaurant",
      "chinese-restaurant": "Chinese Restaurant",
      spa: "Spa & Wellness",
      activity: "Attractions & Activities",
      rental: "Motorbike Rental",
      "beach-club": "Beach Club",
      cafe: "Cafe",
      "pool-villa": "Pool Villa",
    },
    themes: {
      tonight: "Tonight's Pick",
      nightlife: "Nightlife",
      dining: "Local Dining",
      wellness: "Wellness",
      "day-trip": "Day to Night",
      "local-guide": "Local Guide",
    },
    venue: {
      openingHours: "Hours",
      address: "Location",
      priceRange: "Price Tier",
      openInMaps: "Open Google Maps",
      bookSpecial: "Book with pattaya25 Deal",
      instantMessenger: "Instant Messenger Concierge",
      requestBooking: "Request Booking",
      editorPickInArticle: "Featured in This Story",
      viewVenueDetail: "View Details",
      relatedStories: "Featured in Stories",
    },
    errorPage: {
      title: "This page is taking a break",
      body: "We could not load it just now. Please try again in a moment.",
      retry: "Try again",
    },
    booking: {
      title: "Booking Request",
      subtitle: "Submit your details — our concierge confirms your booking via messenger within minutes.",
      name: "Your Name",
      namePlaceholder: "Alex Kim",
      channel: "Preferred Messenger",
      handle: "Messenger ID / Phone",
      handlePlaceholder: "@yourid or +66 / +82 ...",
      date: "Visit Date",
      checkIn: "Check-in",
      checkOut: "Check-out",
      nights: "{n} night(s)",
      time: "Preferred Time",
      partySize: "Guests",
      notes: "Special Requests (optional)",
      notesPlaceholder: "Window table, birthday cake, bottle preference...",
      stayNotesPlaceholder: "Bedrooms needed, barbecue, arrival time...",
      submit: "Send Booking Request",
      submitting: "Sending...",
      successTitle: "Booking Request Received!",
      successBody: "Our Pattaya concierge will message you shortly to confirm your reservation.",
      errorMessage: "Could not submit your request. Please try again or contact us via messenger.",
    },
    partner: {
      eyebrow: "FOR PATTAYA BUSINESS OWNERS",
      title: "List Your Venue on pattaya25",
      subtitle:
        "Submit your venue details and photos. Our editorial team reviews every application within 48 hours and publishes in 4 languages.",
      businessName: "Venue / Business Name",
      businessNamePlaceholder: "e.g. Neon Sky Rooftop Bar",
      category: "Category",
      area: "Area",
      contactName: "Owner / Manager Name",
      contactChannel: "Preferred Contact Channel",
      contactHandle: "LINE ID / WhatsApp / Phone / Email",
      mapsUrl: "Google Maps Link (optional)",
      socialUrl: "Instagram or Website (optional)",
      photoUrls: "Photo Links (optional, one per line)",
      photoUrlsHint: "Paste Google Drive, Instagram, or image URLs.",
      description: "Venue Highlights & Special Offer for pattaya25 Readers",
      descriptionPlaceholder: "Tell us your vibe, signature menu, or VIP perk for pattaya25 guests...",
      tierLabel: "Partnership Option",
      tiers: {
        affiliate: {
          title: "Affiliate VIP Partner",
          desc: "Commission-based bookings + priority concierge promotion",
        },
        free_listing: {
          title: "Free Directory Listing",
          desc: "Basic 4-language venue profile in our Pattaya directory",
        },
        sponsored_feature: {
          title: "Editorial Magazine Feature",
          desc: "Dedicated story + homepage spotlight + social promotion",
        },
      },
      submit: "Submit Venue Application",
      submitting: "Submitting...",
      successTitle: "Application Submitted!",
      successBody: "Thank you! Our Pattaya partnerships team will reach out via your preferred messenger within 48 hours.",
    },
    footer: {
      tagline: "Beyond 24 hours — Pattaya local magazine.",
      rights: "All rights reserved.",
      navigation: "Explore",
      languages: "Languages",
    },
  },
  ko: {
    nav: {
      magazine: "매거진",
      places: "업체 디렉토리",
      partner: "입점 신청",
      bookNow: "VIP 예약 컨시어지",
    },
    hero: {
      eyebrow: "PATTAYA LOCAL MAGAZINE",
      titleLine1: "낮의 바다부터 밤의 라운지까지,",
      titleLine2: "현지 에디터가 고른 파타야",
      subtitle:
        "한식당과 태국 맛집, 바다 앞 시푸드, 카페, 풀빌라, 그리고 코란섬까지 — 파타야에서 먹고 쉬고 둘러볼 곳을 한곳에서 확인하세요.",
      ctaExplore: "추천 스토리 보기",
      ctaPlaces: "전체 업체 탐색",
      livePulse: "파타야 데이 & 나이트 실시간 큐레이션",
    },
    sections: {
      tonightPicks: "오늘 밤의 에디터 픽",
      tonightPicksSub: "매거진 기사를 읽다가 마음에 드는 가게를 바로 예약할 수 있습니다",
      latestStories: "최신 매거진 아티클",
      latestStoriesSub: "파타야 현지 에디터가 직접 발로 뛴 낮과 밤의 리얼 가이드",
      featuredVenues: "지금 가장 핫한 파타야 스팟",
      featuredVenuesSub: "pattaya25 에디터가 고른 파타야 추천 스팟",
      viewAll: "전체 보기",
      readStory: "스토리 읽기",
      loadMore: "더 보기",
      minRead: "분 읽기",
      partnerBannerTitle: "파타야에서 매장을 운영 중이신가요?",
      partnerBannerSub:
        "한국·일본·중국·태국·글로벌 여행객에게 5개 국어 매거진 기사와 예약 대행으로 매장을 홍보해 드립니다.",
      partnerBannerCta: "사장님 입점 신청하기",
    },
    filters: {
      allAreas: "전체 지역",
      allCategories: "전체 업종",
      allTimes: "낮 & 밤 전체",
      day: "낮 액티비티",
      night: "나이트라이프",
      both: "종일 운영",
      partnerOnly: "pattaya25 특가 제휴만",
      resultsCount: "개 매장",
      noResults: "선택한 조건에 맞는 매장이 없습니다. 필터를 조정해 보세요.",
      searchLabel: "매장 이름으로 검색",
      searchButton: "검색",
      searchClear: "검색어 지우기",
      searchNoResults: "“{q}” 이름의 매장을 찾지 못했습니다. 이름의 일부만 짧게 입력해 보세요.",
    },
    areas: {
      "walking-street": "워킹스트리트",
      "central-pattaya": "센트럴 파타야",
      jomtien: "좀티엔",
      naklua: "나끌루아",
      pratumnak: "프라탐낙 힐",
      "north-pattaya": "북부 파타야",
      "koh-larn": "코란섬",
      "east-pattaya": "동파타야",
      sattahip: "사타힙·나좀티엔",
      sriracha: "시라차",
    },
    categories: {
      nightlife: "클럽 & 바",
      ktv: "KTV · 가라오케",
      rooftop: "루프탑 라운지",
      restaurant: "양식 & 기타 맛집",
      "korean-restaurant": "한국식당",
      "thai-restaurant": "태국식당",
      seafood: "시푸드",
      "japanese-restaurant": "일식당",
      "chinese-restaurant": "중식당",
      spa: "스파 & 마사지",
      activity: "관광·액티비티",
      rental: "오토바이 렌탈",
      "beach-club": "비치 클럽",
      cafe: "카페",
      "pool-villa": "풀빌라",
    },
    themes: {
      tonight: "오늘 밤 코스",
      nightlife: "나이트라이프",
      dining: "로컬 맛집",
      wellness: "스파 & 힐링",
      "day-trip": "데이 & 나잇",
      "local-guide": "로컬 가이드",
    },
    venue: {
      openingHours: "영업시간",
      address: "위치",
      priceRange: "가격대",
      openInMaps: "구글 지도로 보기",
      bookSpecial: "pattaya25 특가로 예약하기",
      instantMessenger: "메신저 즉시 문의 & 예약",
      requestBooking: "간편 예약 신청",
      editorPickInArticle: "기사 속 소개된 스팟",
      viewVenueDetail: "매장 상세",
      relatedStories: "이 매장이 소개된 매거진",
    },
    errorPage: {
      title: "잠시 페이지를 불러오지 못했습니다",
      body: "일시적인 오류입니다. 잠시 후 다시 시도해 주세요.",
      retry: "다시 시도",
    },
    booking: {
      title: "예약 신청",
      subtitle: "간단한 정보만 남겨주시면 현지 컨시어지가 메신저로 예약을 빠르게 확정해 드립니다.",
      name: "예약자 성함",
      namePlaceholder: "홍길동 / Kim Min",
      channel: "연락받을 메신저",
      handle: "메신저 ID 또는 연락처",
      handlePlaceholder: "카카오톡 ID / LINE ID / 전화번호",
      date: "방문 날짜",
      checkIn: "체크인",
      checkOut: "체크아웃",
      nights: "{n}박",
      time: "희망 시간",
      partySize: "인원수",
      notes: "요청 사항 (선택)",
      notesPlaceholder: "창가/선셋 테이블 요청, VIP 바틀 문의 등",
      stayNotesPlaceholder: "필요한 침실 수, 바비큐, 도착 예정 시간 등",
      submit: "무료 예약 신청 보내기",
      submitting: "접수 중...",
      successTitle: "예약 신청이 접수되었습니다!",
      successBody: "입력하신 메신저로 pattaya25 컨시어지가 곧 연락드려 예약을 확정해 드립니다.",
      errorMessage: "접수 중 오류가 발생했습니다. 잠시 후 다시 시도하거나 메신저로 바로 문의해 주세요.",
    },
    partner: {
      eyebrow: "파타야 현지 사장님 전용",
      title: "pattaya25 입점 및 제휴 신청",
      subtitle:
        "가게 기본 정보와 사진 링크를 제출해 주시면 48시간 내 검토 후 영어·태국어·한국어·일본어·중국어 5개 국어로 등록해 드립니다.",
      businessName: "매장명 (영문/한글)",
      businessNamePlaceholder: "예: 호라이즌 루프탑 라운지",
      category: "업종",
      area: "지역",
      contactName: "담당자 성함",
      contactChannel: "선호 연락 채널",
      contactHandle: "LINE / WhatsApp / 카카오톡 / 연락처",
      mapsUrl: "구글 지도 링크 (선택)",
      socialUrl: "인스타그램 또는 웹사이트 (선택)",
      photoUrls: "매장 사진 URL (선택, 줄바꿈으로 구분)",
      photoUrlsHint: "구글 드라이브, 인스타그램 또는 이미지 링크를 입력해 주세요.",
      description: "매장 소개 및 pattaya25 방문객 제공 혜택",
      descriptionPlaceholder: "매장의 매력 포인트나 pattaya25 고객에게 제공할 웰컴 드링크/할인 혜택을 적어주세요...",
      tierLabel: "희망 입점 유형",
      tiers: {
        affiliate: {
          title: "제휴 커미션 파트너",
          desc: "예약 확정 시 정산 + 전용 특가 배지 및 컨시어지 우선 추천",
        },
        free_listing: {
          title: "무료 기본 디렉토리 등록",
          desc: "4개 국어 업체 디렉토리 기본 노출",
        },
        sponsored_feature: {
          title: "매거진 에디토리얼 기사 발행",
          desc: "전담 에디터 취재 기사 + 메인 상단 노출 광고",
        },
      },
      submit: "입점 신청서 제출하기",
      submitting: "제출 중...",
      successTitle: "입점 신청이 완료되었습니다!",
      successBody: "감사합니다! pattaya25 파트너십 팀이 48시간 이내에 선택하신 메신저로 연락드리겠습니다.",
    },
    footer: {
      tagline: "24시간을 넘어선 파타야 로컬 매거진",
      rights: "All rights reserved.",
      navigation: "메뉴",
      languages: "언어 선택",
    },
  },
  th: {
    nav: {
      magazine: "แมกกาซีน",
      places: "รวมร้านเด็ด",
      partner: "ลงทะเบียนร้านค้า",
      bookNow: "จอง VIP",
    },
    hero: {
      eyebrow: "PATTAYA LOCAL MAGAZINE",
      titleLine1: "จากทะเลตอนเช้า",
      titleLine2: "ถึงเลาจน์ยามค่ำคืนของพัทยา",
      subtitle:
        "ร้านอาหารไทย ซีฟู้ดริมทะเล คาเฟ่ พูลวิลล่า ไปจนถึงเกาะล้าน รวมที่กิน ที่พัก และที่เที่ยวในพัทยาไว้ในที่เดียว",
      ctaExplore: "อ่านเรื่องแนะนำ",
      ctaPlaces: "ดูร้านทั้งหมด",
      livePulse: "อัปเดตที่เที่ยวกลางวันและกลางคืนพัทยา",
    },
    sections: {
      tonightPicks: "เรื่องเด่นคืนนี้",
      tonightPicksSub: "อ่านรีวิวพร้อมกดจองร้านที่ชอบได้ทันทีในบทความ",
      latestStories: "บทความแมกกาซีนล่าสุด",
      latestStoriesSub: "คู่มือเที่ยวพัทยาแบบอินไซเดอร์โดยทีมงานท้องถิ่น",
      featuredVenues: "ร้านฮอตยอดนิยมตอนนี้",
      featuredVenuesSub: "สถานที่แนะนำในพัทยา คัดโดยทีมบรรณาธิการ pattaya25",
      viewAll: "ดูทั้งหมด",
      readStory: "อ่านต่อ",
      loadMore: "ดูเพิ่มเติม",
      minRead: "นาที",
      partnerBannerTitle: "เป็นเจ้าของร้านหรือธุรกิจในพัทยาใช่ไหม?",
      partnerBannerSub:
        "เข้าถึงนักท่องเที่ยวเกาหลี จีน ไทย และต่างชาติผ่านบทความ 4 ภาษาและระบบจองตรงกับร้าน",
      partnerBannerCta: "สมัครลงร้านกับเรา",
    },
    filters: {
      allAreas: "ทุกโซน",
      allCategories: "ทุกประเภท",
      allTimes: "กลางวันและกลางคืน",
      day: "กลางวัน",
      night: "กลางคืน",
      both: "เปิดทั้งวัน",
      partnerOnly: "เฉพาะร้านดีลพิเศษ VIP",
      resultsCount: "ร้าน",
      noResults: "ไม่พบร้านที่ตรงกับเงื่อนไข ลองปรับตัวกรองอีกครั้ง",
      searchLabel: "ค้นหาจากชื่อร้าน",
      searchButton: "ค้นหา",
      searchClear: "ล้างคำค้นหา",
      searchNoResults: "ไม่พบร้านชื่อ “{q}” ลองพิมพ์ชื่อบางส่วนให้สั้นลง",
    },
    areas: {
      "walking-street": "วอล์กกิ้งสตรีท",
      "central-pattaya": "พัทยากลาง",
      jomtien: "จอมเทียน",
      naklua: "นาเกลือ",
      pratumnak: "เขาพระตำหนัก",
      "north-pattaya": "พัทยาเหนือ",
      "koh-larn": "เกาะล้าน",
      "east-pattaya": "พัทยาตะวันออก",
      sattahip: "สัตหีบ·นาจอมเทียน",
      sriracha: "ศรีราชา",
    },
    categories: {
      nightlife: "คลับและบาร์",
      ktv: "KTV & คาราโอเกะ",
      rooftop: "รูฟท็อปเลาจน์",
      restaurant: "อาหารนานาชาติ",
      "korean-restaurant": "ร้านอาหารเกาหลี",
      "thai-restaurant": "อาหารไทย",
      seafood: "ซีฟู้ด",
      "japanese-restaurant": "ร้านอาหารญี่ปุ่น",
      "chinese-restaurant": "ร้านอาหารจีน",
      spa: "สปาและนวด",
      activity: "ที่เที่ยวและกิจกรรม",
      rental: "เช่ามอเตอร์ไซค์",
      "beach-club": "บีชคลับ",
      cafe: "คาเฟ่",
      "pool-villa": "พูลวิลล่า",
    },
    themes: {
      tonight: "แพลนคืนนี้",
      nightlife: "ไนท์ไลฟ์",
      dining: "ร้านอร่อยโลคอล",
      wellness: "สปาและพักผ่อน",
      "day-trip": "เดย์แอนด์ไนท์",
      "local-guide": "โลคอลไกด์",
    },
    venue: {
      openingHours: "เวลาเปิด-ปิด",
      address: "ที่อยู่",
      priceRange: "ระดับราคา",
      openInMaps: "เปิด Google Maps",
      bookSpecial: "จองพร้อมดีลพิเศษ pattaya25",
      instantMessenger: "แชทจองด่วนผ่านเมสเซนเจอร์",
      requestBooking: "ส่งคำขอจองโต๊ะ",
      editorPickInArticle: "ร้านแนะนำในบทความนี้",
      viewVenueDetail: "ดูรายละเอียด",
      relatedStories: "ปรากฏในบทความ",
    },
    errorPage: {
      title: "โหลดหน้านี้ไม่ได้ชั่วคราว",
      body: "เกิดข้อผิดพลาดชั่วคราว กรุณาลองใหม่อีกครั้งในอีกสักครู่",
      retry: "ลองอีกครั้ง",
    },
    booking: {
      title: "ส่งคำขอจอง",
      subtitle: "กรอกข้อมูลด้านล่าง ทีมคอนเซียร์จของเราจะติดต่อยืนยันการจองผ่านแชทอย่างรวดเร็ว",
      name: "ชื่อผู้จอง",
      namePlaceholder: "สมชาย / Alex",
      channel: "ช่องทางติดต่อที่สะดวก",
      handle: "LINE ID / WhatsApp / เบอร์โทร",
      handlePlaceholder: "@lineid หรือ 08x-xxx-xxxx",
      date: "วันที่เข้าใช้บริการ",
      checkIn: "เช็คอิน",
      checkOut: "เช็คเอาท์",
      nights: "{n} คืน",
      time: "เวลาที่ต้องการ",
      partySize: "จำนวนท่าน",
      notes: "คำขอเพิ่มเติม (ไม่บังคับ)",
      notesPlaceholder: "ขอโต๊ะริมวิว, เค้กวันเกิด ฯลฯ",
      stayNotesPlaceholder: "จำนวนห้องนอน, บาร์บีคิว, เวลาที่จะมาถึง ฯลฯ",
      submit: "ยืนยันคำขอจอง",
      submitting: "กำลังส่ง...",
      successTitle: "ได้รับคำขอจองแล้ว!",
      successBody: "ทีมงาน pattaya25 จะติดต่อกลับผ่านช่องทางที่คุณเลือกเพื่อยืนยันการจองโดยเร็วที่สุด",
      errorMessage: "ไม่สามารถส่งคำขอได้ กรุณาลองใหม่อีกครั้งหรือทักแชทโดยตรง",
    },
    partner: {
      eyebrow: "สำหรับเจ้าของธุรกิจในพัทยา",
      title: "ลงทะเบียนร้านค้ากับ pattaya25",
      subtitle: "ส่งข้อมูลและลิงก์รูปร้านของคุณ ทีมงานจะตรวจสอบและเผยแพร่ใน 4 ภาษาภายใน 48 ชั่วโมง",
      businessName: "ชื่อร้าน / ธุรกิจ",
      businessNamePlaceholder: "เช่น Horizon Rooftop Lounge",
      category: "ประเภทร้าน",
      area: "โซนที่ตั้ง",
      contactName: "ชื่อผู้ติดต่อ",
      contactChannel: "ช่องทางติดต่อ",
      contactHandle: "LINE ID / WhatsApp / เบอร์โทร",
      mapsUrl: "ลิงก์ Google Maps (ไม่บังคับ)",
      socialUrl: "Instagram หรือเว็บไซต์ (ไม่บังคับ)",
      photoUrls: "ลิงก์รูปภาพร้าน (ไม่บังคับ, บรรทัดละ 1 ลิงก์)",
      photoUrlsHint: "วางลิงก์ Google Drive, Instagram หรือรูปภาพได้เลย",
      description: "จุดเด่นของร้านและโปรโมชั่นพิเศษสำหรับผู้อ่าน pattaya25",
      descriptionPlaceholder: "บอกเล่าบรรยากาศ เมนูแนะนำ หรือส่วนลดพิเศษสำหรับลูกค้า...",
      tierLabel: "รูปแบบความร่วมมือ",
      tiers: {
        affiliate: {
          title: "พันธมิตรคอมมิชชั่น (VIP Partner)",
          desc: "รับลูกค้าจองผ่านคอนเซียร์จ พร้อมป้ายดีลพิเศษ",
        },
        free_listing: {
          title: "ลงข้อมูลร้านฟรี",
          desc: "แสดงข้อมูลร้านพื้นฐาน 4 ภาษาในไดเรกทอรี",
        },
        sponsored_feature: {
          title: "บทความรีวิวพิเศษ (Editorial Feature)",
          desc: "เขียนบทความเจาะลึก + โปรโมตหน้าแรก",
        },
      },
      submit: "ส่งใบสมัครร้านค้า",
      submitting: "กำลังส่ง...",
      successTitle: "ส่งใบสมัครเรียบร้อยแล้ว!",
      successBody: "ขอบคุณครับ ทีมพันธมิตร pattaya25 จะติดต่อกลับภายใน 48 ชั่วโมง",
    },
    footer: {
      tagline: "พัทยา 25 ชั่วโมง — นิตยสารโลคอลพัทยา",
      rights: "สงวนลิขสิทธิ์",
      navigation: "เมนูหลัก",
      languages: "ภาษา",
    },
  },
  ja: {
    nav: {
      magazine: "マガジン",
      places: "スポット一覧",
      partner: "掲載のお申し込み",
      bookNow: "VIP予約コンシェルジュ",
    },
    hero: {
      eyebrow: "PATTAYA LOCAL MAGAZINE",
      titleLine1: "朝の海から、",
      titleLine2: "夜のスカイラインまで",
      subtitle:
        "タイ料理に海辺のシーフード、カフェ、プールヴィラ、そしてラン島まで——パタヤで食べて、泊まって、巡る場所をまとめてチェック。",
      ctaExplore: "特集ストーリーを読む",
      ctaPlaces: "すべてのスポットを見る",
      livePulse: "パタヤの昼と夜をリアルタイムに厳選",
    },
    sections: {
      tonightPicks: "今夜の編集部ピックアップ",
      tonightPicksSub: "記事を読みながら気になるお店をそのまま予約できます",
      latestStories: "最新マガジン記事",
      latestStoriesSub: "パタヤ在住エディターが足で集めた昼と夜のリアルガイド",
      featuredVenues: "いま注目のパタヤスポット",
      featuredVenuesSub: "pattaya25編集部が選ぶパタヤのおすすめスポット",
      viewAll: "すべて見る",
      readStory: "記事を読む",
      loadMore: "もっと見る",
      minRead: "分で読了",
      partnerBannerTitle: "パタヤでお店やツアーを運営されていますか？",
      partnerBannerSub:
        "日本・韓国・中国・タイ・欧米の旅行者に向けて、5言語の記事とスムーズなVIP予約で集客をサポートします。",
      partnerBannerCta: "パートナー掲載を申し込む",
    },
    filters: {
      allAreas: "すべてのエリア",
      allCategories: "すべてのカテゴリ",
      allTimes: "昼＆夜すべて",
      day: "昼の体験",
      night: "ナイトライフ",
      both: "終日営業",
      partnerOnly: "pattaya25限定特典ありのみ",
      resultsCount: "件のスポット",
      noResults: "条件に合うスポットが見つかりません。フィルターを変更してみてください。",
      searchLabel: "店名で検索",
      searchButton: "検索",
      searchClear: "検索をクリア",
      searchNoResults: "「{q}」という店名は見つかりませんでした。名前の一部だけで試してみてください。",
    },
    areas: {
      "walking-street": "ウォーキングストリート",
      "central-pattaya": "セントラルパタヤ",
      jomtien: "ジョムティエン",
      naklua: "ナクルア",
      pratumnak: "プラタムナックヒル",
      "north-pattaya": "ノースパタヤ",
      "koh-larn": "ラン島",
      "east-pattaya": "東パタヤ",
      sattahip: "サッタヒープ・ナージョムティエン",
      sriracha: "シラチャ",
    },
    categories: {
      nightlife: "クラブ＆バー",
      ktv: "KTV・カラオケ",
      rooftop: "ルーフトップラウンジ",
      restaurant: "洋食＆グルメ",
      "korean-restaurant": "韓国料理",
      "thai-restaurant": "タイ料理",
      seafood: "シーフード",
      "japanese-restaurant": "日本料理",
      "chinese-restaurant": "中華料理",
      spa: "スパ＆マッサージ",
      activity: "観光・アクティビティ",
      rental: "バイクレンタル",
      "beach-club": "ビーチクラブ",
      cafe: "カフェ",
      "pool-villa": "プールヴィラ",
    },
    themes: {
      tonight: "今夜のおすすめ",
      nightlife: "ナイトライフ",
      dining: "ローカルグルメ",
      wellness: "スパ＆癒やし",
      "day-trip": "デイ＆ナイト",
      "local-guide": "ローカルガイド",
    },
    venue: {
      openingHours: "営業時間",
      address: "所在地",
      priceRange: "価格帯",
      openInMaps: "Googleマップで開く",
      bookSpecial: "pattaya25限定特典で予約する",
      instantMessenger: "メッセンジャーで即時相談・予約",
      requestBooking: "かんたん予約リクエスト",
      editorPickInArticle: "この記事で紹介したスポット",
      viewVenueDetail: "店舗詳細",
      relatedStories: "このお店が紹介された記事",
    },
    errorPage: {
      title: "ページを一時的に読み込めません",
      body: "一時的なエラーです。しばらくしてからもう一度お試しください。",
      retry: "再読み込み",
    },
    booking: {
      title: "予約リクエスト",
      subtitle: "必要事項をご入力いただくと、現地コンシェルジュよりメッセンジャーで迅速にご予約を確定いたします。",
      name: "お名前",
      namePlaceholder: "山田 太郎 / Taro Yamada",
      channel: "ご希望の連絡ツール",
      handle: "IDまたは電話番号",
      handlePlaceholder: "LINE ID / WhatsApp / 電話番号",
      date: "ご来店日",
      checkIn: "チェックイン",
      checkOut: "チェックアウト",
      nights: "{n}泊",
      time: "ご希望時間",
      partySize: "人数",
      notes: "ご要望（任意）",
      notesPlaceholder: "海側の席希望、誕生日サプライズなど...",
      stayNotesPlaceholder: "必要な寝室数、バーベキュー、到着予定時刻など",
      submit: "無料で予約リクエストを送る",
      submitting: "送信中...",
      successTitle: "予約リクエストを受け付けました！",
      successBody: "ご指定のメッセンジャー宛にpattaya25コンシェルジュより折り返しご連絡いたします。",
      errorMessage: "送信に失敗しました。時間をおいて再度お試しいただくか、メッセンジャーより直接ご連絡ください。",
    },
    partner: {
      eyebrow: "パタヤ現地オーナー様向け",
      title: "pattaya25への掲載・提携お申し込み",
      subtitle: "お店の基本情報と写真リンクをご提出いただければ、48時間以内に審査のうえ英・タイ・韓・日・中の5言語で掲載いたします。",
      businessName: "店舗・施設名",
      businessNamePlaceholder: "例：Horizon Rooftop Lounge",
      category: "業種",
      area: "エリア",
      contactName: "ご担当者様名",
      contactChannel: "ご希望の連絡方法",
      contactHandle: "LINE ID / WhatsApp / 電話 / メール",
      mapsUrl: "GoogleマップURL（任意）",
      socialUrl: "Instagramまたは公式サイト（任意）",
      photoUrls: "店舗写真のURL（任意・1行に1つ）",
      photoUrlsHint: "GoogleドライブやInstagram、画像URLを貼り付けてください。",
      description: "お店の魅力・pattaya25読者向けの限定特典",
      descriptionPlaceholder: "雰囲気や看板メニュー、pattaya25読者へのウェルカムドリンク・割引特典などをご記入ください...",
      tierLabel: "ご希望の掲載プラン",
      tiers: {
        affiliate: {
          title: "VIP成果報酬パートナー",
          desc: "予約成立ベース＋限定特典バッジ＆コンシェルジュ優先案内",
        },
        free_listing: {
          title: "無料ベーシック掲載",
          desc: "5言語ディレクトリへの基本情報掲載",
        },
        sponsored_feature: {
          title: "マガジン特集記事タイアップ",
          desc: "編集部による取材記事＋トップページ注目枠掲載",
        },
      },
      submit: "掲載お申し込みを送信する",
      submitting: "送信中...",
      successTitle: "お申し込みを受け付けました！",
      successBody: "ありがとうございます。48時間以内にpattaya25パートナー担当よりご連絡いたします。",
    },
    footer: {
      tagline: "24時間を超えるパタヤ・ローカルマガジン",
      rights: "All rights reserved.",
      navigation: "メニュー",
      languages: "言語切替",
    },
  },
  zh: {
    nav: {
      magazine: "杂志特辑",
      places: "精选商户",
      partner: "商户入驻",
      bookNow: "VIP 礼宾预订",
    },
    hero: {
      eyebrow: "PATTAYA LOCAL MAGAZINE",
      titleLine1: "从白昼翡翠海",
      titleLine2: "到夜晚霓虹天际线",
      subtitle:
        "泰国菜、海边海鲜、咖啡厅、泳池别墅，还有格兰岛——在芭提雅吃什么、住哪里、去哪玩，一站式查看。",
      ctaExplore: "阅读推荐故事",
      ctaPlaces: "探索全部商户",
      livePulse: "芭提雅日夜精选实时更新",
    },
    sections: {
      tonightPicks: "今夜编辑严选",
      tonightPicksSub: "阅读杂志故事的同时，点击内嵌商户卡片即可直达预订",
      latestStories: "最新杂志故事",
      latestStoriesSub: "芭提雅本地编辑亲测的日与夜深度攻略",
      featuredVenues: "人气热门商户",
      featuredVenuesSub: "pattaya25编辑精选的芭提雅推荐地点",
      viewAll: "查看全部",
      readStory: "阅读全文",
      loadMore: "查看更多",
      minRead: "分钟阅读",
      partnerBannerTitle: "在芭提雅经营门店或项目？",
      partnerBannerSub:
        "通过 pattaya25 四语杂志专题与高效预订礼宾，精准触达中、韩、泰及全球高消费游客。",
      partnerBannerCta: "申请商户入驻",
    },
    filters: {
      allAreas: "全部区域",
      allCategories: "全部分类",
      allTimes: "日间与夜间",
      day: "日间体验",
      night: "夜生活",
      both: "全天营业",
      partnerOnly: "仅看 pattaya25 专属特惠",
      resultsCount: "家商户",
      noResults: "暂无符合条件的商户，请尝试调整筛选条件。",
      searchLabel: "按店名搜索",
      searchButton: "搜索",
      searchClear: "清除搜索",
      searchNoResults: "没有找到名为“{q}”的商户，请尝试只输入店名的一部分。",
    },
    areas: {
      "walking-street": "步行街",
      "central-pattaya": "芭提雅市中心",
      jomtien: "仲天海滩",
      naklua: "那歌区",
      pratumnak: "帕山",
      "north-pattaya": "北芭提雅",
      "koh-larn": "格兰岛",
      "east-pattaya": "东芭提雅",
      sattahip: "梭桃邑·纳中天",
      sriracha: "是拉差",
    },
    categories: {
      nightlife: "夜店与酒吧",
      ktv: "KTV · 歌厅",
      rooftop: "高空露台吧",
      restaurant: "西餐与美食",
      "korean-restaurant": "韩国餐厅",
      "thai-restaurant": "泰国餐厅",
      seafood: "海鲜餐厅",
      "japanese-restaurant": "日本餐厅",
      "chinese-restaurant": "中餐馆",
      spa: "水疗与按摩",
      activity: "景点与玩乐",
      rental: "摩托车租赁",
      "beach-club": "海滩俱乐部",
      cafe: "咖啡馆",
      "pool-villa": "泳池别墅",
    },
    themes: {
      tonight: "今夜精选",
      nightlife: "夜生活",
      dining: "地道美食",
      wellness: "水疗放松",
      "day-trip": "日夜畅玩",
      "local-guide": "本地指南",
    },
    venue: {
      openingHours: "营业时间",
      address: "地址",
      priceRange: "消费档次",
      openInMaps: "打开谷歌地图",
      bookSpecial: "享 pattaya25 特惠预订",
      instantMessenger: "即时通讯礼宾咨询",
      requestBooking: "提交预订",
      editorPickInArticle: "本期推荐商户",
      viewVenueDetail: "查看详情",
      relatedStories: "相关杂志特辑",
    },
    errorPage: {
      title: "页面暂时无法加载",
      body: "出现临时错误，请稍后重试。",
      retry: "重试",
    },
    booking: {
      title: "预订申请",
      subtitle: "留下您的出行信息，本地礼宾将通过即时通讯快速为您确认预订。",
      name: "您的称呼",
      namePlaceholder: "陈先生 / Alex",
      channel: "首选联系方式",
      handle: "账号 ID 或手机号",
      handlePlaceholder: "LINE / WhatsApp / 电话",
      date: "到访日期",
      checkIn: "入住日期",
      checkOut: "退房日期",
      nights: "{n}晚",
      time: "预计时间",
      partySize: "人数",
      notes: "备注需求（选填）",
      notesPlaceholder: "海景景观座、生日布置、卡座咨询等...",
      stayNotesPlaceholder: "所需卧室数、烧烤、预计到达时间等",
      submit: "免费提交预订申请",
      submitting: "提交中...",
      successTitle: "预订申请已收到！",
      successBody: "pattaya25 本地礼宾将尽快联系您确认预约。",
      errorMessage: "提交失败，请稍后重试或直接通过即时通讯联系我们。",
    },
    partner: {
      eyebrow: "芭提雅本地商家专属通道",
      title: "申请入驻 pattaya25",
      subtitle: "提交您的门店信息与照片链接，编辑团队将在48小时内审核并以英/泰/韩/中四语上线发布。",
      businessName: "商户名称",
      businessNamePlaceholder: "例如：Horizon Rooftop Lounge",
      category: "经营类目",
      area: "所在区域",
      contactName: "负责人姓名",
      contactChannel: "首选联系渠道",
      contactHandle: "LINE / WhatsApp / 电话 / 邮箱",
      mapsUrl: "Google Maps 链接（选填）",
      socialUrl: "Instagram 或官网（选填）",
      photoUrls: "门店照片链接（选填，每行一条）",
      photoUrlsHint: "支持粘贴网盘、Instagram 或图片直链。",
      description: "门店亮点与 pattaya25 读者专属福利",
      descriptionPlaceholder: "介绍您的特色氛围、招牌菜品或为 pattaya25 客人提供的专属礼遇...",
      tierLabel: "合作模式",
      tiers: {
        affiliate: {
          title: "VIP 佣金合作伙伴",
          desc: "按成功预订结算 + 专属特惠徽章与礼宾优先推荐",
        },
        free_listing: {
          title: "免费基础收录",
          desc: "芭提雅四语商户目录免费基础展示",
        },
        sponsored_feature: {
          title: "杂志专题深度报道",
          desc: "编辑团队定制软文 + 首页焦点位曝光",
        },
      },
      submit: "提交入驻申请",
      submitting: "提交中...",
      successTitle: "入驻申请已提交！",
      successBody: "感谢申请！pattaya25 商务团队将在48小时内通过您选择的渠道与您联系。",
    },
    footer: {
      tagline: "超越24小时——芭提雅本地生活杂志",
      rights: "保留所有权利。",
      navigation: "导航",
      languages: "语言切换",
    },
  },
};
