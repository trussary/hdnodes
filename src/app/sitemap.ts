import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { resolveLocaleFromHost } from "@/lib/locale";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
  const isVi = resolveLocaleFromHost(host) === "vi";
  const siteUrl = isVi ? "https://hdnodes.vn" : "https://hdnodes.com";

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          "en-US": "https://hdnodes.com",
          "vi-VN": "https://hdnodes.vn",
        },
      },
    },
  ];
}
