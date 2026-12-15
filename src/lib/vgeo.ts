import type { Locale } from "@/lib/locale";

/**
 * VGEO — HDNodes product #2 (after Brio Class). Single source of truth for its URL and copy so every
 * section presents it identically. Facts only: free check, VI + EN, local service businesses in Vietnam, pilot.
 */
/** One host per language (VGEO D-160): .com serves English, .vn serves Vietnamese. */
export const VGEO_ORIGINS = {
  en: "https://vgeo.hdnodes.com",
  vi: "https://vgeo.hdnodes.vn",
} as const satisfies Record<Locale, string>;
export const VGEO_ORIGIN = VGEO_ORIGINS.en;

/** Bare host shown to people, e.g. in aria labels. */
export function vgeoDomain(locale: Locale): string {
  return VGEO_ORIGINS[locale].replace("https://", "");
}

/** Locale-aware VGEO entry URL. Opened in the same tab (no target=_blank). */
export function vgeoHref(locale: Locale): string {
  return `${VGEO_ORIGINS[locale]}/${locale}`;
}

export const VGEO_COPY = {
  vi: {
    cta: "Dùng thử VGEO",
    tagline:
      "Kiểm tra doanh nghiệp của bạn có được ChatGPT và Gemini gợi ý hay không, ai đang được gợi ý thay bạn, và cần làm gì để được nhắc đến.",
    short: "Kiểm tra ChatGPT và Gemini có gợi ý doanh nghiệp bạn.",
    meta: "Miễn phí · Tiếng Việt & English · Doanh nghiệp dịch vụ tại Việt Nam",
    status: "Thí điểm",
    hubLabel: "VGEO — Hiện diện trên ChatGPT & Gemini",
  },
  en: {
    cta: "Try VGEO",
    tagline:
      "See whether ChatGPT and Gemini recommend your business, who they recommend instead, and what to fix.",
    short: "See whether ChatGPT and Gemini recommend your business.",
    meta: "Free check · Vietnamese & English · Local service businesses in Vietnam",
    status: "Pilot",
    hubLabel: "VGEO — AI Recommendation Check",
  },
} as const satisfies Record<Locale, Record<string, string>>;
