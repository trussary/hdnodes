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
  it("renders Vietnamese (default) dual-pillar showcase, Brio Class link, crisp roadmap labels, and bespoke bubbles with zero truncation", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <PillarsShowcase />
      </SiteProvider>
    );

    const section = container.querySelector("section#products");
    expect(section).not.toBeNull();
    expect(container.querySelectorAll(".truncate").length).toBe(0);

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

    // Verify Multi-Product Lab crisp non-truncated pipeline rows & tags
    expect(screen.getByText("NodeFlow AI")).toBeTruthy();
    expect(screen.getByText("Đang ươm")).toBeTruthy();
    expect(screen.getByText("Core UI Kit")).toBeTruthy();
    expect(screen.getByText("Dùng chung")).toBeTruthy();
    expect(screen.getByText("Next SaaS")).toBeTruthy();
    expect(screen.getByText("2027")).toBeTruthy();

    // Verify HDNodes Lab pill sits in its own docked slot outside the pipeline group
    const pipelineGroup = screen.getByRole("group", {
      name: "HDNodes product pipeline",
    });
    const labBtn = screen.getByRole("button", { name: /^HDNodes Lab$/i });
    expect(pipelineGroup.contains(labBtn)).toBe(false);

    // Verify Bespoke Software founder-client dialogue & crisp sprint delivery pill
    expect(screen.getByText(/Cần hệ thống vận hành & AI riêng/)).toBeTruthy();
    expect(screen.getByText(/Kiến trúc gọn, demo ngay tuần này/)).toBeTruthy();
    expect(screen.getByText("✓ Bàn giao Sprint đúng hạn")).toBeTruthy();
  });

  it("renders alternating split rows, metric benchmark anchors, and zero-truncation labels in VI and EN", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <TestHarness />
      </SiteProvider>
    );

    expect(container.querySelector("section#bespoke")).not.toBeNull();
    expect(container.querySelectorAll(".truncate").length).toBe(0);
    expect(screen.getByText("Chuẩn mực kỹ thuật")).toBeTruthy();
    expect(
      screen.getByText("Studio: HDNodes · Flagship: Brio · Stack: AI + Web")
    ).toBeTruthy();

    // Concise release row titles (no truncation)
    expect(screen.getByText("AI Workflow & Admin")).toBeTruthy();
    expect(screen.getByText("Phân quyền & Bảo mật")).toBeTruthy();
    expect(screen.getByText("Kiến trúc Core & API")).toBeTruthy();

    // Animated counters & VI benchmark captions
    expect(screen.getByText("2.5×")).toBeTruthy();
    expect(screen.getAllByText("100%").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("99.9%")).toBeTruthy();
    expect(screen.getByText("40%")).toBeTruthy();
    expect(
      screen.getAllByText("Đối chiếu từ dự án thực tế").length
    ).toBe(3);

    // Switch to English and verify all copy + benchmark captions update cleanly
    fireEvent.click(screen.getByTestId("toggle-locale"));

    expect(container.querySelectorAll(".truncate").length).toBe(0);
    expect(screen.getByText("Core pillars")).toBeTruthy();
    expect(screen.getByText("Multi-Product Lab")).toBeTruthy();
    expect(screen.getByText("In Lab")).toBeTruthy();
    expect(screen.getByText("Shared")).toBeTruthy();
    expect(screen.getByText("✓ Production Sprint Ready")).toBeTruthy();
    expect(screen.getByText("Product craft")).toBeTruthy();
    expect(screen.getByText("Tailored, zero bloat")).toBeTruthy();
    expect(screen.getByText("Sprint milestones 4/4")).toBeTruthy();
    expect(screen.getByText("Recent releases")).toBeTruthy();
    expect(screen.getByText("System Reliability")).toBeTruthy();
    expect(screen.getByText("Built to scale")).toBeTruthy();
    expect(screen.getByText("lower operational overhead")).toBeTruthy();
    expect(
      screen.getAllByText("Measured across live HDNodes builds").length
    ).toBe(3);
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
