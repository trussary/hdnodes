import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";
import { BRIO_CLASS_URL, HOME_LABEL, contentPage, type ContentSlug } from "@/lib/pages";
import { vgeoHref } from "@/lib/vgeo";
import { ORG_ID, languageAlternates, otherLocale, pageUrl, siteUrlFor } from "@/lib/site";

export const OG_IMAGE_PATH = "/brand/og-image.jpg";

const OG_LOCALE: Record<Locale, string> = { vi: "vi_VN", en: "en_US" };
const IN_LANGUAGE: Record<Locale, string> = { vi: "vi-VN", en: "en-US" };

/** Title, description, canonical (own host), hreflang (same path on the other host), OG and Twitter. */
export function contentMetadata(slug: ContentSlug, locale: Locale): Metadata {
  const page = contentPage(slug);
  const copy = page.copy[locale];
  const url = pageUrl(locale, page.path);
  const image = { url: OG_IMAGE_PATH, width: 1200, height: 630, type: "image/jpeg", alt: copy.metaTitle };

  return {
    metadataBase: new URL(siteUrlFor(locale)),
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: url, languages: languageAlternates(page.path) },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[otherLocale(locale)]],
      siteName: "HDNodes",
      title: copy.metaTitle,
      description: copy.metaDescription,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [{ url: OG_IMAGE_PATH, alt: copy.metaTitle }],
    },
  };
}

type JsonLdNode = Record<string, unknown>;

function mainEntity(slug: ContentSlug, locale: Locale, url: string): JsonLdNode | null {
  const copy = contentPage(slug).copy[locale];
  switch (slug) {
    case "brio-class":
      return {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "Brio Class",
        url: BRIO_CLASS_URL,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        description: copy.lead,
        publisher: { "@id": ORG_ID },
      };
    case "vgeo":
      return {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "VGEO",
        url: vgeoHref(locale),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: ["vi", "en"],
        description: copy.lead,
        publisher: { "@id": ORG_ID },
      };
    case "services":
      return {
        "@type": "Service",
        "@id": `${url}#service`,
        name: copy.h1,
        serviceType: locale === "vi" ? "Phần mềm may đo" : "Bespoke software engineering",
        description: copy.metaDescription,
        url,
        provider: { "@id": ORG_ID },
      };
    case "about":
      return null;
  }
}

/** WebPage (AboutPage on /about) + BreadcrumbList + the page's main entity, linked to the layout's Organization. */
export function contentJsonLd(slug: ContentSlug, locale: Locale): JsonLdNode {
  const page = contentPage(slug);
  const copy = page.copy[locale];
  const siteUrl = siteUrlFor(locale);
  const url = pageUrl(locale, page.path);
  const entity = mainEntity(slug, locale, url);

  const webPage: JsonLdNode = {
    "@type": slug === "about" ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: copy.metaTitle,
    description: copy.metaDescription,
    inLanguage: IN_LANGUAGE[locale],
    isPartOf: { "@id": `${siteUrl}/#website` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    primaryImageOfPage: `${siteUrl}${OG_IMAGE_PATH}`,
    ...(slug === "about"
      ? { about: { "@id": ORG_ID }, mainEntity: { "@id": ORG_ID } }
      : { about: { "@id": entity?.["@id"] }, publisher: { "@id": ORG_ID } }),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: HOME_LABEL[locale], item: siteUrl },
      { "@type": "ListItem", position: 2, name: copy.nav, item: url },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": entity ? [webPage, breadcrumb, entity] : [webPage, breadcrumb],
  };
}
