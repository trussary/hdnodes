import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { resolveLocaleFromHost } from "@/lib/locale";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
  const isVi = resolveLocaleFromHost(host) === "vi";
  const siteUrl = isVi ? "https://hdnodes.vn" : "https://hdnodes.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
