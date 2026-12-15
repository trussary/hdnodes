import type { MetadataRoute } from "next";
import { CONTENT_PAGES } from "@/lib/pages";
import { pageUrl, requestLocale } from "@/lib/site";

/** Each host lists only its own URLs; the other host's same path is the hreflang alternate. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locale = await requestLocale();
  const lastModified = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: pageUrl(locale, path),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority,
    alternates: { languages: { "en-US": pageUrl("en", path), "vi-VN": pageUrl("vi", path) } },
  });

  return [entry("/", 1), ...CONTENT_PAGES.map((p) => entry(p.path, 0.8))];
}
