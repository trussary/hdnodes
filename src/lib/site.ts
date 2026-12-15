import { headers } from "next/headers";
import { resolveLocaleFromHost, type Locale } from "@/lib/locale";

/** One host per language: hdnodes.com serves English, hdnodes.vn serves Vietnamese. */
export const SITE_ORIGINS = {
  en: "https://hdnodes.com",
  vi: "https://hdnodes.vn",
} as const satisfies Record<Locale, string>;

/** Single Organization node shared by the layout and every page's JSON-LD. */
export const ORG_ID = `${SITE_ORIGINS.en}/#organization`;

export function siteUrlFor(locale: Locale): string {
  return SITE_ORIGINS[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "vi" ? "en" : "vi";
}

/** Absolute URL of `path` on the host that serves `locale`. "/" maps to the bare origin. */
export function pageUrl(locale: Locale, path = "/"): string {
  return path === "/" ? SITE_ORIGINS[locale] : `${SITE_ORIGINS[locale]}${path}`;
}

/** hreflang map for one path: same path on each language host, x-default on the en host. */
export function languageAlternates(path = "/"): Record<string, string> {
  return {
    "vi-VN": pageUrl("vi", path),
    "en-US": pageUrl("en", path),
    "x-default": pageUrl("en", path),
  };
}

/** Language of the current request, decided by its host only. */
export async function requestLocale(): Promise<Locale> {
  const hdrs = await headers();
  return resolveLocaleFromHost(hdrs.get("x-forwarded-host") ?? hdrs.get("host"));
}
