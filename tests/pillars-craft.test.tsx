import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SiteProvider, useSite } from "@/context/SiteContext";
import { PillarsShowcase } from "@/components/sections/PillarsShowcase";
import { CraftSplitMetrics } from "@/components/sections/CraftSplitMetrics";

function TestHarness() {
  const { locale, toggleLocale, inquiryOpen, inquiryTopic } = useSite();
  return (
    <div>
      <button type="button" data-testid="toggle-locale" onClick={toggleLocale}>
        Locale: {locale}
      </button>
      <div data-testid="inquiry-state">
        {inquiryOpen ? `open:${inquiryTopic}` : "closed"}
      </div>
      <PillarsShowcase />
      <CraftSplitMetrics />
    </div>
  );
}

describe("PillarsShowcase & CraftSplitMetrics (Track T2)", () => {
  it("renders Vietnamese (default) dual-pillar showcase, Brio Class link, future products, and bespoke bubbles", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <PillarsShowcase />
      </SiteProvider>
    );

    const section = container.querySelector("section#products");
    expect(section).not.toBeNull();

    expect(screen.getByText("Năng lực cốt lõi")).toBeTruthy();
    expect(screen.getByText("Hệ sản phẩm tiếp nối")).toBeTruthy();
    expect(screen.getByText("Phần mềm may đo")).toBeTruthy();

    // Verify Brio Class external links and authentic assets
    const brioLinks = screen
      .getAllByRole("link")
      .filter((el) => el.getAttribute("href") === "https://brioclass.com");
    expect(brioLinks.length).toBeGreaterThanOrEqual(1);
    expect(brioLinks[0].getAttribute("target")).toBe("_blank");

    expect(screen.getByAltText("Brio Class mascot")).toBeTruthy();
    expect(screen.getByText("LIVE")).toBeTruthy();
    expect(screen.getByText("IELTS & CEFR")).toBeTruthy();
    expect(screen.getByText("AI Teacher Draft")).toBeTruthy();
    expect(screen.getByText("Skill Profile")).toBeTruthy();

    // Verify Multi-Product Lab pipeline rows
    expect(screen.getByText("Brio Class — Live")).toBeTruthy();
    expect(screen.getByText("NodeFlow AI — In Lab")).toBeTruthy();
    expect(screen.getByText("Core DS v2 — Shared")).toBeTruthy();
    expect(screen.getByText("Next SaaS — 2027")).toBeTruthy();

    // Verify Bespoke Software founder-client dialogue & milestone
    expect(screen.getByText(/Cần hệ thống vận hành & AI riêng/)).toBeTruthy();
    expect(screen.getByText(/Kiến trúc gọn, demo ngay tuần này/)).toBeTruthy();
    expect(screen.getByText(/✓ Bàn giao Sprint Production/)).toBeTruthy();
  });

  it("renders alternating split feature rows and animated metric counters in Vietnamese and English", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <TestHarness />
      </SiteProvider>
    );

    expect(container.querySelector("section#bespoke")).not.toBeNull();
    expect(screen.getByText("Chuẩn mực kỹ thuật")).toBeTruthy();
    expect(
      screen.getByText("Studio: HDNodes · Flagship: Brio · Stack: AI + Web")
    ).toBeTruthy();

    // Animated counters render exact target numerals in JSDOM
    expect(screen.getByText("2.5×")).toBeTruthy();
    expect(screen.getAllByText("100%").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("99.9%")).toBeTruthy();
    expect(screen.getByText("40%")).toBeTruthy();

    // Switch to English and verify all copy updates cleanly
    fireEvent.click(screen.getByTestId("toggle-locale"));

    expect(screen.getByText("Core pillars")).toBeTruthy();
    expect(screen.getByText("Multi-Product Lab")).toBeTruthy();
    expect(screen.getByText("Bespoke Software")).toBeTruthy();
    expect(screen.getByText("Product craft")).toBeTruthy();
    expect(screen.getByText("Tailored, zero bloat")).toBeTruthy();
    expect(screen.getByText("Sprint milestones 4/4")).toBeTruthy();
    expect(screen.getByText("Recent releases")).toBeTruthy();
    expect(screen.getByText("System Reliability")).toBeTruthy();
    expect(screen.getByText("Built to scale")).toBeTruthy();
    expect(screen.getByText("lower operational overhead")).toBeTruthy();
  });

  it("supports interactive widget states and triggers bespoke inquiry modal", () => {
    render(
      <SiteProvider initialLocale="en">
        <TestHarness />
      </SiteProvider>
    );

    // 1. Brio Class module row selection
    const draftBtn = screen.getByRole("button", { name: /AI Teacher Draft/i });
    const ieltsBtn = screen.getByRole("button", { name: /IELTS & CEFR/i });
    expect(ieltsBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(draftBtn);
    expect(draftBtn.getAttribute("aria-pressed")).toBe("true");
    expect(ieltsBtn.getAttribute("aria-pressed")).toBe("false");

    // 2. HDNodes Lab floating confirm pill interaction
    const labBtn = screen.getByRole("button", { name: /^HDNodes Lab$/i });
    fireEvent.click(labBtn);
    expect(screen.getByText(/Stage ready/)).toBeTruthy();

    // 3. Split Row 1 stacked card selection
    const saasStackBtn = screen.getByRole("button", {
      name: /Upcoming SaaS Products/i,
    });
    fireEvent.click(saasStackBtn);
    expect(saasStackBtn.getAttribute("aria-pressed")).toBe("true");

    // 4. Split Row 2 sprint segment selector
    const sprint2Btn = screen.getByRole("button", { name: "Sprint 2" });
    fireEvent.click(sprint2Btn);
    expect(screen.getByText("Sprint milestones 2/4")).toBeTruthy();
    expect(screen.getByText("50%")).toBeTruthy();

    // 5. Split Row 3 reliability verification & bespoke inquiry trigger
    const verifyBtn = screen.getByRole("button", {
      name: "Verify system reliability",
    });
    fireEvent.click(verifyBtn);
    expect(screen.getByText("Verified OK")).toBeTruthy();

    expect(screen.getByTestId("inquiry-state").textContent).toBe("closed");
    fireEvent.click(
      screen.getByRole("button", { name: /Discuss a bespoke build/i })
    );
    expect(screen.getByTestId("inquiry-state").textContent).toBe("open:bespoke");
  });
});
