import type { Locale, LocalizedText } from "./i18n";

export type BookingMode = "concierge" | "direct_promo";

export interface VenueCourse {
  id: string;
  duration?: string;
  price_thb: number;
  label: LocalizedText;
}

export interface VenueHighlight {
  title: LocalizedText;
  subtitle?: LocalizedText;
}

export interface Venue {
  id: string;
  slug: string;
  booking_mode: BookingMode;
  visible_locales: Locale[];
  category:
    | "korean-restaurant"
    | "thai-restaurant"
    | "seafood"
    | "japanese-restaurant"
    | "chinese-restaurant"
    | "restaurant"
    | "cafe"
    | "pool-villa"
    | "ktv"
    | "spa"
    | "rooftop"
    | "nightlife"
    | "beach-club"
    | "activity"
    | "rental";
  area:
    | "walking-street"
    | "central-pattaya"
    | "jomtien"
    | "naklua"
    | "pratumnak"
    | "north-pattaya"
    | "koh-larn"
    | "east-pattaya"
    | "sattahip"
    | "sriracha";
  time_of_day: "day" | "night" | "both";
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  promo_badge: LocalizedText | null;
  address: string;
  google_maps_url: string | null;
  opening_hours: string;
  price_tier: number;
  price_range?: string | null;
  cover_image_url: string;
  gallery_urls: string[];
  tags: string[];
  is_partner: boolean;
  is_featured: boolean;
  affiliate_url: string | null;
  line_id: string | null;
  whatsapp_number: string | null;
  kakao_channel_url: string | null;
  phone: string | null;
  website_url: string | null;
  spoken_languages: string[];
  pickup_info: LocalizedText | null;
  courses: VenueCourse[];
  highlights: VenueHighlight[];
  rating: number;
}

export type ArticleBodyBlock =
  | { type: "heading"; content: LocalizedText }
  | { type: "paragraph"; content: LocalizedText }
  | { type: "quote"; content: LocalizedText }
  | { type: "image"; url: string; caption?: LocalizedText }
  | {
      type: "venue_embed";
      venue_slug: string;
      editor_note?: LocalizedText;
    }
  | {
      type: "metrics";
      items: {
        label: LocalizedText;
        value: LocalizedText;
        sub?: LocalizedText;
      }[];
    }
  | {
      type: "timeline";
      title?: LocalizedText;
      items: {
        badge: LocalizedText;
        time?: LocalizedText;
        title: LocalizedText;
        detail: LocalizedText;
      }[];
    }
  | {
      type: "comparison";
      title?: LocalizedText;
      items: {
        tag?: LocalizedText;
        title: LocalizedText;
        price?: LocalizedText;
        points: LocalizedText[];
      }[];
    }
  | {
      type: "checklist";
      title?: LocalizedText;
      items: {
        title: LocalizedText;
        detail: LocalizedText;
      }[];
    }
  | {
      type: "faq";
      title?: LocalizedText;
      items: {
        q: LocalizedText;
        a: LocalizedText;
      }[];
    };

export interface Article {
  id: string;
  slug: string;
  visible_locales: Locale[];
  theme:
    | "tonight"
    | "nightlife"
    | "dining"
    | "wellness"
    | "day-trip"
    | "local-guide";
  title: LocalizedText;
  subtitle: LocalizedText;
  excerpt: LocalizedText;
  body_blocks: ArticleBodyBlock[];
  cover_image_url: string;
  author_name: string;
  read_time_minutes: number;
  is_featured: boolean;
  show_ads: boolean;
  published_at: string;
}

export interface BookingInquiryInput {
  venue_id: string;
  locale: Locale;
  customer_name: string;
  contact_channel: "line" | "whatsapp" | "kakao" | "email" | "phone";
  contact_handle: string;
  visit_date: string;
  check_out_date?: string;
  visit_time?: string;
  party_size: number;
  selected_course?: string;
  estimated_total_thb?: number;
  notes?: string;
}

export interface PartnerSubmissionInput {
  locale: Locale;
  business_name: string;
  category: string;
  area: string;
  contact_name: string;
  contact_channel: "line" | "whatsapp" | "kakao" | "email" | "phone";
  contact_handle: string;
  google_maps_url?: string;
  instagram_or_website?: string;
  photo_urls?: string[];
  description?: string;
  partnership_tier: "affiliate" | "free_listing" | "sponsored_feature";
}
