import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { SiteProvider } from "@/context/SiteContext";
import { PillarsShowcase } from "@/components/sections/PillarsShowcase";
import { CtaFooter } from "@/components/sections/CtaFooter";
import { VGEO_COPY, vgeoHref } from "@/lib/vgeo";

afterEach(cleanup);

function renderPillars(locale: "vi" | "en") {
  return render(
    <SiteProvider initialLocale={locale}>
      <PillarsShowcase />
    </SiteProvider>
  );
}

describe("VGEO as HDNodes product #2", () => {
  it("builds locale-aware same-tab URLs", () => {
    expect(vgeoHref("vi")).toBe("https://vgeo.hdnodes.vn/vi");
    expect(vgeoHref("en")).toBe("https://vgeo.hdnodes.com/en");
    expect(VGEO_COPY.vi.cta).toBe("Dùng thử VGEO");
    expect(VGEO_COPY.en.cta).toBe("Try VGEO");
  });

  it.each([
    ["vi", "https://vgeo.hdnodes.vn/vi", "Dùng thử VGEO", "Thí điểm"],
    ["en", "https://vgeo.hdnodes.com/en", "Try VGEO", "Pilot"],
  ] as const)("renders the VGEO card right after Brio Class (%s)", (locale, href, cta, status) => {
    const { container } = renderPillars(locale);

    const headings = Array.from(container.querySelectorAll("section#products h3")).map(
      (h) => h.textContent
    );
    expect(headings[0]).toBe("Brio Class");
    expect(headings[1]).toBe("VGEO");

    // Equal weight: Brio Class and VGEO share the same 2-column row
    const grid = container.querySelector("section#products .grid");
    expect(grid?.className).toContain("md:grid-cols-2");

    const card = screen.getByTestId("product-card-vgeo");
    expect(within(card).getByRole("img", { name: "VGEO logo" })).toBeTruthy();
    expect(within(card).getByText(VGEO_COPY[locale].short)).toBeTruthy();
    expect(within(card).getByText(VGEO_COPY[locale].meta)).toBeTruthy();
    expect(within(card).getByText(status)).toBeTruthy();

    const ctaLink = within(card).getByRole("link", { name: new RegExp(`^${cta}$`) });
    expect(ctaLink.getAttribute("href")).toBe(href);
    expect(ctaLink.getAttribute("target")).toBeNull();
    // Every link leaves for VGEO itself, except the one to the on-site /vgeo page (D-161)
    for (const link of within(card).getAllByRole("link")) {
      expect([href, "/vgeo"]).toContain(link.getAttribute("href"));
    }
    expect(within(card).getByRole("link", { name: locale === "vi" ? "Tìm hiểu VGEO" : "About VGEO" }).getAttribute("href")).toBe("/vgeo");

    // Lab pipeline lists VGEO right after Brio Class
    const pipeline = screen.getByRole("group", { name: "HDNodes product pipeline" });
    const labels = within(pipeline)
      .getAllByRole("button")
      .map((b) => b.textContent ?? "");
    expect(labels[0]).toContain("Brio Class");
    expect(labels[1]).toContain("VGEO");
    expect(screen.getByText("5 nodes")).toBeTruthy();
  });

  it("supports interactive VGEO check-step rows", () => {
    renderPillars("en");
    const first = screen.getByRole("button", { name: /ChatGPT & Gemini/ });
    const instead = screen.getByRole("button", { name: /Who they pick instead/ });
    expect(first.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(instead);
    expect(instead.getAttribute("aria-pressed")).toBe("true");
    expect(first.getAttribute("aria-pressed")).toBe("false");
  });

  it.each([
    ["vi", "/vgeo", "Sở hữu Brio Class và VGEO."],
    ["en", "/vgeo", "Creator of Brio Class and VGEO."],
  ] as const)("lists VGEO after Brio Class in the footer Products column (%s)", (locale, href, tagline) => {
    const { container } = render(
      <SiteProvider initialLocale={locale}>
        <CtaFooter />
      </SiteProvider>
    );
    const vgeoLink = screen.getByRole("link", { name: /^VGEO/ });
    expect(vgeoLink.getAttribute("href")).toBe(href);
    expect(vgeoLink.getAttribute("target")).toBeNull();

    const productsList = vgeoLink.closest("ul");
    const items = Array.from(productsList?.querySelectorAll("a") ?? []).map((a) => a.textContent);
    expect(items[0]).toContain("Brio Class");
    expect(items[1]).toContain("VGEO");
    expect(container.textContent).toContain(tagline);
  });
});
