import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SiteProvider, useSite } from "@/context/SiteContext";
import { DarkBentoGrid } from "@/components/sections/DarkBentoGrid";
import { HubConvergence } from "@/components/sections/HubConvergence";

function LocaleToggleHarness({ children }: { children: React.ReactNode }) {
  const { locale, toggleLocale } = useSite();
  return (
    <div>
      <button type="button" data-testid="locale-toggle" onClick={toggleLocale}>
        {locale}
      </button>
      {children}
    </div>
  );
}

describe("Track T3 — DarkBentoGrid & HubConvergence", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      writable: true,
      value: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, String(value));
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
        clear: () => {
          store.clear();
        },
      },
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("renders DarkBentoGrid in default Vietnamese with all 8 cards, metrics, and studio photo", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <DarkBentoGrid />
      </SiteProvider>
    );

    const section = container.querySelector("section.hdn-dark-section");
    expect(section).not.toBeNull();

    expect(screen.getByText("Năng lực toàn diện")).toBeDefined();
    expect(section?.textContent).toContain("Mọi mảnh ghép kỹ thuật");
    expect(section?.textContent).toContain("trong một đội ngũ");
    expect(
      screen.getByLabelText(
        "Từ kiến trúc hệ thống, AI đến giao diện chuẩn sản phẩm."
      )
    ).toBeDefined();

    // (1) Studio photo card + glass badge
    expect(screen.getByText("HDNodes Craft · Product & Bespoke")).toBeDefined();
    const img = screen.getByAltText(
      "Thiết bị di động hiển thị hệ thống giao diện sản phẩm HDNodes"
    );
    expect(img.getAttribute("src")).toContain("bento-phone.jpg");

    // (2, 5, 6, 7) White feature cards
    expect(screen.getByText("Web & SaaS chuẩn mực")).toBeDefined();
    expect(screen.getByText("AI có kiểm soát")).toBeDefined();
    expect(
      screen.getByText(
        "Chuẩn xác, minh bạch theo kỷ luật sản phẩm từ Brio Class."
      )
    ).toBeDefined();
    expect(screen.getByText("Bảo mật & Dữ liệu riêng")).toBeDefined();
    expect(screen.getByText("Kiến trúc may đo linh hoạt")).toBeDefined();

    // (3, 4, 8) Glossy violet cushion stat cards
    expect(screen.getByText("3×")).toBeDefined();
    expect(screen.getByText("nhanh hơn khi ra mắt sản phẩm")).toBeDefined();
    expect(screen.getByText("40%")).toBeDefined();
    expect(screen.getByText("giảm thao tác thủ công")).toBeDefined();
    expect(screen.getByText("5×")).toBeDefined();
    expect(screen.getByText("đồng bộ vận hành")).toBeDefined();

    // Exactly 8 Bento articles
    expect(container.querySelectorAll("article").length).toBe(8);
  });

  it("switches DarkBentoGrid cleanly to English and back to Vietnamese", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <LocaleToggleHarness>
          <DarkBentoGrid />
        </LocaleToggleHarness>
      </SiteProvider>
    );

    fireEvent.click(screen.getByTestId("locale-toggle"));

    expect(screen.getByText("Full-stack studio")).toBeDefined();
    expect(container.textContent).toContain("Every engineering layer");
    expect(container.textContent).toContain("under one roof");
    expect(
      screen.getByLabelText(
        "Product architecture, controlled AI, and tactile interfaces built by one team."
      )
    ).toBeDefined();

    expect(screen.getByText("Modern Web & SaaS")).toBeDefined();
    expect(screen.getByText("Controlled AI Workflows")).toBeDefined();
    expect(
      screen.getByText(
        "Reliable, auditable AI shaped by real Brio Class production discipline."
      )
    ).toBeDefined();
    expect(screen.getByText("Security & Data Ownership")).toBeDefined();
    expect(screen.getByText("Tailor-made Enterprise Systems")).toBeDefined();

    expect(screen.getByText("faster time to launch")).toBeDefined();
    expect(screen.getByText("less manual admin")).toBeDefined();
    expect(screen.getByText("clearer operational sync")).toBeDefined();
  });

  it("renders HubConvergence (#ecosystem) in Vietnamese with 7 friction pills, HDNodes hub, dashed SVG tree, and 5 output nodes", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <HubConvergence />
      </SiteProvider>
    );

    const section = container.querySelector("section#ecosystem");
    expect(section).not.toBeNull();

    expect(screen.getByText("Rời rạc → Kết nối")).toBeDefined();
    expect(section?.textContent).toContain("Từ công cụ phân mảnh");
    expect(section?.textContent).toContain("đến lõi sản phẩm tinh gọn");

    // 7 scattered friction pills
    const viFrictions = [
      "Excel rời rạc",
      "Chat trôi việc",
      "Nhập liệu tay",
      "File thất lạc",
      "App chắp vá",
      "Báo cáo chậm",
      "Quy trình ngắt quãng",
    ];
    for (const label of viFrictions) {
      expect(screen.getByText(label)).toBeDefined();
    }

    // Center 3D cushion Hub node
    expect(screen.getByText("HDNodes")).toBeDefined();
    expect(screen.getByText("Lõi công nghệ HDNodes")).toBeDefined();
    const markImg = screen.getByAltText("HDNodes emblem");
    expect(markImg.getAttribute("src")).toContain("hdnodes-mark.png");

    // Animated dashed SVG connectors
    const dashFlowPaths = container.querySelectorAll("svg .hdn-dash-flow");
    expect(dashFlowPaths.length).toBeGreaterThanOrEqual(5);

    // 5 output nodes including Brio Class external link
    const viOutputs = [
      "Brio Class — AI EdTech Platform",
      "VGEO — Hiện diện trên ChatGPT & Gemini",
      "Phần mềm vận hành may đo",
      "Tự động hóa AI & Dữ liệu",
      "Web, Mobile & API đồng bộ",
    ];
    for (const node of viOutputs) {
      expect(screen.getByText(node)).toBeDefined();
    }

    const brioLink = screen
      .getByText("Brio Class — AI EdTech Platform")
      .closest("a");
    expect(brioLink?.getAttribute("href")).toBe("https://brioclass.com");

    const vgeoLink = screen
      .getByText("VGEO — Hiện diện trên ChatGPT & Gemini")
      .closest("a");
    expect(vgeoLink?.getAttribute("href")).toBe("https://vgeo.hdnodes.com/vi");
    expect(vgeoLink?.getAttribute("target")).toBeNull();
  });

  it("renders HubConvergence cleanly in English", () => {
    const { container } = render(
      <SiteProvider initialLocale="en">
        <HubConvergence />
      </SiteProvider>
    );

    expect(screen.getByText("Before → After")).toBeDefined();
    expect(container.textContent).toContain("From scattered tools");
    expect(container.textContent).toContain("to connected software nodes");

    const enFrictions = [
      "Scattered spreadsheets",
      "Lost chat threads",
      "Manual data entry",
      "Misplaced files",
      "Disconnected apps",
      "Delayed reports",
      "Broken handoffs",
    ];
    for (const label of enFrictions) {
      expect(screen.getByText(label)).toBeDefined();
    }

    expect(screen.getByText("Your software core")).toBeDefined();

    const enOutputs = [
      "Brio Class — AI EdTech Platform",
      "VGEO — AI Recommendation Check",
      "Tailor-made Operational Software",
      "AI & Data Workflow Automation",
      "Unified Web, Mobile & APIs",
    ];
    for (const node of enOutputs) {
      expect(screen.getByText(node)).toBeDefined();
    }
  });

  it("switches both DarkBentoGrid and HubConvergence together VI -> EN -> VI and respects concise copy budgets", () => {
    render(
      <SiteProvider initialLocale="vi">
        <LocaleToggleHarness>
          <DarkBentoGrid />
          <HubConvergence />
        </LocaleToggleHarness>
      </SiteProvider>
    );

    const countWords = (s: string) => s.trim().split(/\s+/).length;

    const viBentoLead =
      "Từ kiến trúc hệ thống, AI đến giao diện chuẩn sản phẩm.";
    const viHubLead = "Gom quy trình phân mảnh về một lõi phần mềm đồng bộ.";
    expect(countWords(viBentoLead)).toBeLessThanOrEqual(13);
    expect(countWords(viHubLead)).toBeLessThanOrEqual(13);
    expect(screen.getByLabelText(viBentoLead)).toBeDefined();
    expect(screen.getByLabelText(viHubLead)).toBeDefined();

    // Switch to English
    fireEvent.click(screen.getByTestId("locale-toggle"));

    const enBentoLead =
      "Product architecture, controlled AI, and tactile interfaces built by one team.";
    const enHubLead =
      "Replace fragmented spreadsheets and chats with one unified software core.";
    expect(countWords(enBentoLead)).toBeLessThanOrEqual(13);
    expect(countWords(enHubLead)).toBeLessThanOrEqual(13);
    expect(screen.getByLabelText(enBentoLead)).toBeDefined();
    expect(screen.getByLabelText(enHubLead)).toBeDefined();
    expect(screen.getByText("Your software core")).toBeDefined();

    // Switch back to Vietnamese
    fireEvent.click(screen.getByTestId("locale-toggle"));
    expect(screen.getByText("Lõi công nghệ HDNodes")).toBeDefined();
    expect(screen.getByText("Web & SaaS chuẩn mực")).toBeDefined();
  });

  it("applies compact mobile vertical rhythm on DarkBentoGrid cards while preserving md/lg geometry (C4-1)", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <DarkBentoGrid />
      </SiteProvider>
    );

    const articles = Array.from(container.querySelectorAll("article"));
    expect(articles.length).toBe(8);

    // (1) Studio photo card uses compact mobile min-h-[320px] scaling to md:min-h-[380px] lg:min-h-[520px]
    const photoCard = articles[0];
    expect(photoCard.className).toContain("min-h-[320px]");
    expect(photoCard.className).toContain("md:min-h-[380px]");
    expect(photoCard.className).toContain("lg:min-h-[520px]");

    // White feature cards (indices 1, 4, 5, 6) have min-h-0 gap-5 p-6 on mobile and md:min-h-[245px] on tablet/desktop
    for (const idx of [1, 4, 5, 6]) {
      const cls = articles[idx].className.split(/\s+/);
      expect(cls).toContain("min-h-0");
      expect(cls).toContain("gap-5");
      expect(cls).toContain("p-6");
      expect(cls).toContain("md:min-h-[245px]");
      expect(cls).not.toContain("min-h-[245px]");
    }

    // Violet cushion stat cards (indices 2, 3, 7) have min-h-[168px] p-6 on mobile and md:min-h-[245px] md:p-7 on tablet/desktop
    for (const idx of [2, 3, 7]) {
      const cls = articles[idx].className.split(/\s+/);
      expect(cls).toContain("min-h-[168px]");
      expect(cls).toContain("p-6");
      expect(cls).toContain("md:min-h-[245px]");
      expect(cls).toContain("md:p-7");
      expect(cls).not.toContain("min-h-[245px]");
    }
  });
});
