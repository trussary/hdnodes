import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";

let currentHost = "hdnodes.vn";
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ host: currentHost }),
}));

import { CONTENT_PAGES, type ContentSlug } from "@/lib/pages";
import { contentJsonLd, contentMetadata } from "@/lib/page-seo";
import { ORG_ID, requestLocale } from "@/lib/site";
import { vgeoHref } from "@/lib/vgeo";
import { ContentPage } from "@/components/content/ContentPage";
import { SiteProvider } from "@/context/SiteContext";
import { PillarsShowcase } from "@/components/sections/PillarsShowcase";
import { ProcessFounders } from "@/components/sections/ProcessFounders";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import * as brioRoute from "@/app/brio-class/page";
import * as vgeoRoute from "@/app/vgeo/page";
import * as servicesRoute from "@/app/services/page";
import * as aboutRoute from "@/app/about/page";

const ROUTES = {
  "brio-class": brioRoute,
  vgeo: vgeoRoute,
  services: servicesRoute,
  about: aboutRoute,
} as const;

const SLUGS = CONTENT_PAGES.map((p) => p.slug) as ContentSlug[];
const HOSTS = [
  ["hdnodes.vn", "vi", "https://hdnodes.vn", "https://hdnodes.com"],
  ["hdnodes.com", "en", "https://hdnodes.com", "https://hdnodes.vn"],
] as const;

beforeEach(() => {
  currentHost = "hdnodes.vn";
  window.localStorage.clear();
});
afterEach(cleanup);

describe("content pages · metadata per host", () => {
  it.each(HOSTS)("language follows the host (%s → %s)", async (host, locale) => {
    currentHost = host;
    expect(await requestLocale()).toBe(locale);
  });

  for (const slug of SLUGS) {
    it.each(HOSTS)(`/${slug} on %s: own title, canonical, hreflang, OG`, async (host, locale, origin, otherOrigin) => {
      currentHost = host;
      const meta = await ROUTES[slug].generateMetadata();
      const page = CONTENT_PAGES.find((p) => p.slug === slug)!;
      const copy = page.copy[locale];

      expect(meta.title).toBe(copy.metaTitle);
      expect(meta.description).toBe(copy.metaDescription);
      expect(meta.alternates?.canonical).toBe(`${origin}/${slug}`);
      const langs = meta.alternates?.languages as Record<string, string>;
      expect(langs["vi-VN"]).toBe(`https://hdnodes.vn/${slug}`);
      expect(langs["en-US"]).toBe(`https://hdnodes.com/${slug}`);
      expect(langs["x-default"]).toBe(`https://hdnodes.com/${slug}`);
      expect(Object.values(langs)).toContain(`${otherOrigin}/${slug}`);

      const og = meta.openGraph as { url: string; locale: string; images: { url: string }[] };
      expect(og.url).toBe(`${origin}/${slug}`);
      expect(og.locale).toBe(locale === "vi" ? "vi_VN" : "en_US");
      expect(og.images[0].url).toBe("/brand/og-image.jpg");
      expect(String(meta.metadataBase)).toBe(`${origin}/`);
      expect((meta.twitter as { title: string }).title).toBe(copy.metaTitle);
    });
  }

  it("titles and descriptions are unique across pages and languages", () => {
    const titles = SLUGS.flatMap((s) => [contentMetadata(s, "vi").title, contentMetadata(s, "en").title]);
    const descs = SLUGS.flatMap((s) => [
      contentMetadata(s, "vi").description,
      contentMetadata(s, "en").description,
    ]);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descs).size).toBe(descs.length);
  });

  it("Vietnamese copy carries diacritics (no ASCII-only fallbacks)", () => {
    for (const p of CONTENT_PAGES) {
      expect(p.copy.vi.metaDescription).toMatch(/[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i);
    }
  });
});

describe("content pages · JSON-LD", () => {
  it.each([
    ["brio-class", "WebPage", "SoftwareApplication"],
    ["vgeo", "WebPage", "SoftwareApplication"],
    ["services", "WebPage", "Service"],
    ["about", "AboutPage", null],
  ] as const)("/%s has %s + BreadcrumbList (+ %s) tied to the shared Organization", (slug, pageType, entityType) => {
    for (const [, locale, origin] of HOSTS) {
      const graph = contentJsonLd(slug, locale)["@graph"] as Record<string, unknown>[];
      const types = graph.map((n) => n["@type"]);
      expect(types).toContain(pageType);
      expect(types).toContain("BreadcrumbList");
      if (entityType) expect(types).toContain(entityType);

      const page = graph.find((n) => n["@type"] === pageType)!;
      expect(page.url).toBe(`${origin}/${slug}`);
      expect(page.isPartOf).toEqual({ "@id": `${origin}/#website` });
      expect(page.inLanguage).toBe(locale === "vi" ? "vi-VN" : "en-US");

      const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList")!.itemListElement as {
        position: number;
        item: string;
      }[];
      expect(crumbs.map((c) => c.item)).toEqual([origin, `${origin}/${slug}`]);

      const json = JSON.stringify(graph);
      expect(json).toContain(ORG_ID);
      if (entityType) {
        const entity = graph.find((n) => n["@type"] === entityType)!;
        const orgRef = entity.publisher ?? entity.provider;
        expect(orgRef).toEqual({ "@id": ORG_ID });
      }
    }
  });

  it("VGEO's app URL is the per-language host", () => {
    for (const locale of ["vi", "en"] as const) {
      const graph = contentJsonLd("vgeo", locale)["@graph"] as Record<string, unknown>[];
      expect(graph.find((n) => n["@type"] === "SoftwareApplication")!.url).toBe(vgeoHref(locale));
    }
  });

  it("layout shares the same Organization @id", async () => {
    const fs = await import("node:fs");
    const src = fs.readFileSync("src/app/layout.tsx", "utf8");
    expect(src).toContain('"@id": ORG_ID');
    expect(ORG_ID).toBe("https://hdnodes.com/#organization");
  });
});

describe("sitemap and robots per host", () => {
  it.each(HOSTS)("%s lists only its own URLs, with the other host as alternate", async (host, _locale, origin, otherOrigin) => {
    currentHost = host;
    const entries = await sitemap();
    expect(entries.map((e) => e.url)).toEqual([origin, ...SLUGS.map((s) => `${origin}/${s}`)]);
    for (const e of entries) {
      expect(e.url.startsWith(origin)).toBe(true);
      const langs = e.alternates?.languages as Record<string, string>;
      const path = e.url.slice(origin.length);
      expect(langs).toEqual({
        "en-US": `https://hdnodes.com${path}`,
        "vi-VN": `https://hdnodes.vn${path}`,
      });
      expect(Object.values(langs)).toContain(`${otherOrigin}${path}`);
    }
  });

  it.each(HOSTS)("robots unchanged on %s", async (host, _locale, origin) => {
    currentHost = host;
    const r = await robots();
    expect(r.sitemap).toBe(`${origin}/sitemap.xml`);
    expect(r.rules).toEqual([{ userAgent: "*", allow: "/", disallow: ["/api/"] }]);
  });
});

describe("content pages · rendering and links", () => {
  it.each(HOSTS)("/vgeo on %s renders host language and links out to the per-language VGEO host", (_h, locale) => {
    render(<ContentPage slug="vgeo" locale={locale} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("VGEO");
    const cta = screen.getByRole("link", { name: locale === "vi" ? "Dùng thử VGEO" : "Try VGEO" });
    expect(cta.getAttribute("href")).toBe(vgeoHref(locale));
    expect(document.documentElement.lang).toBe(locale);
  });

  it("language link points to the same path on the other host", () => {
    render(<ContentPage slug="about" locale="vi" />);
    const lang = screen.getByRole("link", { name: "English (hdnodes.com)" });
    expect(lang.getAttribute("href")).toBe("https://hdnodes.com/about");
    cleanup();
    render(<ContentPage slug="about" locale="en" />);
    expect(screen.getByRole("link", { name: "Tiếng Việt (hdnodes.vn)" }).getAttribute("href")).toBe(
      "https://hdnodes.vn/about"
    );
  });

  it("host language wins over a saved language choice", () => {
    window.localStorage.setItem("hdnodes-locale", "en");
    render(<ContentPage slug="services" locale="vi" />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Phần mềm may đo theo yêu cầu");
    expect(screen.getByText("Khởi động sản phẩm hoặc")).toBeTruthy();
    expect(document.documentElement.lang).toBe("vi");
  });

  it("page nav links every content page and marks the current one; breadcrumb goes home", () => {
    render(<ContentPage slug="brio-class" locale="en" />);
    const nav = screen.getByRole("navigation", { name: "HDNodes pages" });
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/brio-class", "/vgeo", "/services", "/about"]);
    expect(within(nav).getByRole("link", { name: "Brio Class" }).getAttribute("aria-current")).toBe("page");
    const crumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(crumb).getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("link", { name: "Open Brio Class" }).getAttribute("href")).toBe("https://brioclass.com");
  });

  it("services CTA opens the existing inquiry modal", () => {
    render(<ContentPage slug="services" locale="en" />);
    fireEvent.click(screen.getAllByRole("button", { name: "Start a project" })[0]);
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  it("about lists both founders and links each product page", () => {
    render(<ContentPage slug="about" locale="vi" />);
    const founders = document.getElementById("founders")!;
    expect(within(founders).getByText("Dave Nguyen")).toBeTruthy();
    expect(within(founders).getByText("Kelvin Pham")).toBeTruthy();
    const products = document.getElementById("products")!;
    const hrefs = within(products)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/brio-class", "/vgeo", "/services"]);
  });

  it("JSON-LD script is rendered on the page", () => {
    const { container } = render(<ContentPage slug="services" locale="vi" />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script?.innerHTML ?? "{}");
    expect(data["@graph"].map((n: { "@type": string }) => n["@type"])).toContain("Service");
  });

  it.each(["vi", "en"] as const)("home sections link to the content pages (%s)", (locale) => {
    render(
      <SiteProvider initialLocale={locale}>
        <PillarsShowcase />
        <ProcessFounders />
      </SiteProvider>
    );
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    for (const path of ["/brio-class", "/vgeo", "/services", "/about"]) expect(hrefs).toContain(path);
  });
});
