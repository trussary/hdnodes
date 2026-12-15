import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SiteProvider, useSite } from "@/context/SiteContext";
import { DeviceSatellites } from "@/components/sections/DeviceSatellites";
import { ProcessFounders } from "@/components/sections/ProcessFounders";
import { CtaFooter } from "@/components/sections/CtaFooter";

function SiteHarness({ children }: { children: React.ReactNode }) {
  const { locale, toggleLocale, inquiryOpen, inquiryTopic } = useSite();
  return (
    <div>
      <div
        data-testid="site-state"
        data-locale={locale}
        data-open={String(inquiryOpen)}
        data-topic={inquiryTopic}
      />
      <button type="button" data-testid="toggle-locale" onClick={toggleLocale}>
        Toggle Locale
      </button>
      {children}
    </div>
  );
}

function ensureLocalStorageMock() {
  const store = new Map<string, string>();
  const mockStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    writable: true,
    value: mockStorage,
  });
}

describe("Track T4 · DeviceSatellites, ProcessFounders & CtaFooter", () => {
  beforeEach(() => {
    ensureLocalStorageMock();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders localized Vietnamese phone preview labels in vi and English phone labels in en", () => {
    render(
      <SiteProvider initialLocale="vi">
        <SiteHarness>
          <DeviceSatellites />
        </SiteHarness>
      </SiteProvider>
    );

    // VI defaults & localized phone screen labels (C4-2b)
    expect(screen.getByText("Đa nền tảng")).toBeTruthy();
    expect(screen.getByText("HDNodes Vận hành")).toBeTruthy();
    expect(screen.getByText("Đồng bộ đa thiết bị")).toBeTruthy();
    expect(screen.getByText("Tiến độ Sprint")).toBeTruthy();
    expect(screen.getByText("Hệ thống đang chạy")).toBeTruthy();

    // 4-column bar chart labels
    for (const col of ["S1", "S2", "S3", "Live"]) {
      expect(screen.getByText(col)).toBeTruthy();
    }

    // Localized VI system rows
    expect(screen.getByText("Brio Class Web & Mobile")).toBeTruthy();
    expect(screen.getByText("Cổng vận hành may đo")).toBeTruthy();
    expect(screen.getByText("Luồng xử lý AI")).toBeTruthy();

    // 4 floating satellite pills in VI
    expect(screen.getByText("Tốc độ tức thì")).toBeTruthy();
    expect(screen.getByText("Chuẩn Design System")).toBeTruthy();
    expect(screen.getByText("Brio Class Live")).toBeTruthy();
    expect(screen.getByText("May đo linh hoạt")).toBeTruthy();

    // Trigger inquiry via circular → button
    const exploreBtn = screen.getByRole("button", {
      name: /Khám phá hệ thống vận hành HDNodes/i,
    });
    fireEvent.click(exploreBtn);
    expect(screen.getByTestId("site-state").getAttribute("data-open")).toBe("true");
    expect(screen.getByTestId("site-state").getAttribute("data-topic")).toBe("bespoke");

    // Switch VI -> EN and verify English phone preview & satellite labels
    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByText("Cross-platform")).toBeTruthy();
    expect(screen.getByText("HDNodes Delivery")).toBeTruthy();
    expect(screen.getByText("Multi-device sync")).toBeTruthy();
    expect(screen.getByText("Sprint Velocity")).toBeTruthy();
    expect(screen.getByText("Live Systems")).toBeTruthy();
    expect(screen.getByText("Bespoke Portal")).toBeTruthy();
    expect(screen.getByText("AI Worker Queue")).toBeTruthy();
    expect(screen.getByText("Instant performance")).toBeTruthy();
    expect(screen.getByText("Unified Design System")).toBeTruthy();
    expect(screen.getByText("Tailored workflows")).toBeTruthy();
  });

  it("switches Process accordion (01) → (02) → (03) with plain executive copy (zero Manrope jargon), mobile inline preview, and exact founders", () => {
    const { container } = render(
      <SiteProvider initialLocale="vi">
        <SiteHarness>
          <ProcessFounders />
        </SiteHarness>
      </SiteProvider>
    );

    // Section anchor id="founders"
    const section = container.querySelector("section#founders");
    expect(section).not.toBeNull();
    expect(section?.textContent).not.toMatch(/manrope/i);

    const liveCard = screen.getByTestId("process-live-card");
    expect(within(liveCard).getByText("(01)")).toBeTruthy();
    expect(within(liveCard).getByText("Kiến trúc & Luồng cốt lõi")).toBeTruthy();
    expect(within(liveCard).getByText("Dave Nguyen & Kelvin Pham")).toBeTruthy();
    expect(within(liveCard).getByText("DN")).toBeTruthy();
    expect(within(liveCard).getByText("KP")).toBeTruthy();
    expect(within(liveCard).getByText("+You")).toBeTruthy();

    // Step (01) starts active + inline mobile deliverable pill shows step (01) output
    const step01Btn = screen.getByRole("button", { name: /\(01\)/i });
    const step02Btn = screen.getByRole("button", { name: /\(02\)/i });
    const step03Btn = screen.getByRole("button", { name: /\(03\)/i });

    expect(step01Btn.getAttribute("aria-expanded")).toBe("true");
    expect(step02Btn.getAttribute("aria-expanded")).toBe("false");
    expect(step03Btn.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByTestId("mobile-step-deliverable").textContent).toContain(
      "Kiến trúc & Luồng cốt lõi"
    );

    // Click step (02): plain executive VI copy & zero "Manrope" jargon (C4-2a)
    fireEvent.click(step02Btn);
    expect(step01Btn.getAttribute("aria-expanded")).toBe("false");
    expect(step02Btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Thiết kế & lập trình theo tuần")).toBeTruthy();
    expect(
      screen.getByText("Giao diện tinh gọn, bàn giao bản chạy thử mỗi tuần.")
    ).toBeTruthy();
    expect(section?.textContent).not.toMatch(/manrope/i);
    expect(within(liveCard).getByText("(02)")).toBeTruthy();
    expect(within(liveCard).getByText("Thiết kế & Bản chạy hàng tuần")).toBeTruthy();
    expect(within(liveCard).getByText("72%")).toBeTruthy();
    expect(screen.getByTestId("mobile-step-deliverable").textContent).toContain(
      "Dave Nguyen & Kelvin Pham"
    );

    // Click step (03)
    fireEvent.click(step03Btn);
    expect(step02Btn.getAttribute("aria-expanded")).toBe("false");
    expect(step03Btn.getAttribute("aria-expanded")).toBe("true");
    expect(within(liveCard).getByText("(03)")).toBeTruthy();
    expect(within(liveCard).getByText("Vận hành thực tế & Mở rộng")).toBeTruthy();
    expect(within(liveCard).getByText("100%")).toBeTruthy();
    expect(section?.textContent).not.toMatch(/manrope/i);

    // Click KeycapButton inside live preview card
    const previewCta = within(liveCard).getByRole("button", {
      name: /Bắt đầu cùng Founders/i,
    });
    fireEvent.click(previewCta);
    expect(screen.getByTestId("site-state").getAttribute("data-open")).toBe("true");
    expect(screen.getByTestId("site-state").getAttribute("data-topic")).toBe("bespoke");

    // Verify exact Founders spotlight names: Dave Nguyen & Kelvin Pham
    expect(screen.getByRole("heading", { name: "Dave Nguyen" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Kelvin Pham" })).toBeTruthy();

    // Switch VI -> EN and verify English founder roles, Step 02 plain EN copy, and zero "Manrope"
    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByText("How we work")).toBeTruthy();
    expect(within(liveCard).getByText("Production Launch & Scale")).toBeTruthy();
    fireEvent.click(step02Btn);
    expect(screen.getByText("Weekly design & engineering sprints")).toBeTruthy();
    expect(
      screen.getByText(
        "Clean interfaces and working software demos delivered every week."
      )
    ).toBeTruthy();
    expect(section?.textContent).not.toMatch(/manrope/i);
    expect(screen.getByText("Co-Founder · Product & Systems Architecture")).toBeTruthy();
    expect(screen.getByText("Co-Founder · Engineering & Platform Craft")).toBeTruthy();
  });

  it("enforces dark obsidian #13121a backdrop on Section 8 CTA (C1-1) and verifies footer links & wordmark", () => {
    render(
      <SiteProvider initialLocale="vi">
        <SiteHarness>
          <CtaFooter />
        </SiteHarness>
      </SiteProvider>
    );

    // Regression assertion for BUG-01 / C1-1: .hdn-obsidian-cta + explicit #13121a (rgb(19, 18, 26))
    const ctaBanner = screen.getByTestId("final-cta-banner");
    expect(ctaBanner.className).toContain("hdn-obsidian-cta");
    expect(ctaBanner.className).toContain("bg-[#13121a]");
    expect(ctaBanner.style.backgroundColor).toBe("rgb(19, 18, 26)");

    // Inline CTA VI copy and trigger
    expect(screen.getByText("Khởi động sản phẩm hoặc")).toBeTruthy();
    expect(screen.getByText("dự án")).toBeTruthy();
    expect(screen.getByText("ngay hôm nay")).toBeTruthy();

    const inlineCta = screen.getByRole("button", { name: "Liên hệ HDNodes" });
    fireEvent.click(inlineCta);
    expect(screen.getByTestId("site-state").getAttribute("data-open")).toBe("true");
    expect(screen.getByTestId("site-state").getAttribute("data-topic")).toBe("bespoke");

    // Verify critical external & domain links
    const brioLink = screen.getByRole("link", { name: /Brio Class/i });
    expect(brioLink.getAttribute("href")).toBe("/brio-class");

    const comLink = screen.getByRole("link", { name: /^hdnodes\.com$/i });
    expect(comLink.getAttribute("href")).toBe("https://hdnodes.com");

    const vnLink = screen.getByRole("link", { name: /^hdnodes\.vn$/i });
    expect(vnLink.getAttribute("href")).toBe("https://hdnodes.vn");

    const mailLink = screen.getByRole("link", { name: /support@hdnodes\.vn/i });
    expect(mailLink.getAttribute("href")).toBe("mailto:support@hdnodes.vn");

    // Founder links in footer
    const daveLink = screen.getByRole("link", { name: /Dave Nguyen/i });
    const kelvinLink = screen.getByRole("link", { name: /Kelvin Pham/i });
    expect(daveLink.getAttribute("href")).toBe("/about#founders");
    expect(kelvinLink.getAttribute("href")).toBe("/about#founders");
    expect(screen.getByRole("link", { name: /Về HDNodes/ }).getAttribute("href")).toBe("/about");

    // Giant edge-to-edge HDNodes wordmark
    expect(screen.getByTestId("footer-giant-wordmark").textContent).toBe("HDNodes");

    // Switch VI -> EN
    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByText("Launch your next product or")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Talk to HDNodes" })).toBeTruthy();
    expect(screen.getByText("Bespoke Software")).toBeTruthy();
    const enMailLink = screen.getByRole("link", { name: /support@hdnodes\.com/i });
    expect(enMailLink.getAttribute("href")).toBe("mailto:support@hdnodes.com");
    expect(
      screen.getByText("© 2026 HDNodes. Founded by Dave Nguyen & Kelvin Pham.")
    ).toBeTruthy();
  });
});
