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
      <div data-testid="site-state" data-locale={locale} data-open={String(inquiryOpen)} data-topic={inquiryTopic} />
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

  it("renders DeviceSatellites mobile mockup, 3D bar chart, Live Systems, and switches VI ↔ EN", () => {
    render(
      <SiteProvider initialLocale="vi">
        <SiteHarness>
          <DeviceSatellites />
        </SiteHarness>
      </SiteProvider>
    );

    // VI defaults
    expect(screen.getByText("Đa nền tảng")).toBeTruthy();
    expect(screen.getByText("HDNodes Delivery")).toBeTruthy();
    expect(screen.getByText("Live Systems")).toBeTruthy();

    // 4-column bar chart labels
    for (const col of ["S1", "S2", "S3", "Live"]) {
      expect(screen.getByText(col)).toBeTruthy();
    }

    // Live Systems rows
    expect(screen.getByText("Brio Class Web & Mobile")).toBeTruthy();
    expect(screen.getByText("Bespoke Portal")).toBeTruthy();
    expect(screen.getByText("AI Worker Queue")).toBeTruthy();

    // 4 floating satellite pills in VI
    expect(screen.getByText("Tốc độ tức thì")).toBeTruthy();
    expect(screen.getByText("Chuẩn Design System")).toBeTruthy();
    expect(screen.getByText("Brio Class Live")).toBeTruthy();
    expect(screen.getByText("May đo linh hoạt")).toBeTruthy();

    // Trigger inquiry via circular → button in Live Systems
    const exploreBtn = screen.getByRole("button", {
      name: /Khám phá hệ thống vận hành HDNodes/i,
    });
    fireEvent.click(exploreBtn);
    expect(screen.getByTestId("site-state").getAttribute("data-open")).toBe("true");
    expect(screen.getByTestId("site-state").getAttribute("data-topic")).toBe("bespoke");

    // Switch VI -> EN
    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByText("Cross-platform")).toBeTruthy();
    expect(screen.getByText("Instant performance")).toBeTruthy();
    expect(screen.getByText("Unified Design System")).toBeTruthy();
    expect(screen.getByText("Tailored workflows")).toBeTruthy();
  });

  it("switches Process accordion (01) → (02) → (03) updating live card and renders Dave Nguyen & Kelvin Pham", () => {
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

    const liveCard = screen.getByTestId("process-live-card");
    expect(within(liveCard).getByText("(01)")).toBeTruthy();
    expect(within(liveCard).getByText("Kiến trúc & Luồng cốt lõi")).toBeTruthy();
    expect(within(liveCard).getByText("Dave Nguyen & Kelvin Pham")).toBeTruthy();
    expect(within(liveCard).getByText("DN")).toBeTruthy();
    expect(within(liveCard).getByText("KP")).toBeTruthy();
    expect(within(liveCard).getByText("+You")).toBeTruthy();

    // Step (01) starts active
    const step01Btn = screen.getByRole("button", { name: /\(01\)/i });
    const step02Btn = screen.getByRole("button", { name: /\(02\)/i });
    const step03Btn = screen.getByRole("button", { name: /\(03\)/i });

    expect(step01Btn.getAttribute("aria-expanded")).toBe("true");
    expect(step02Btn.getAttribute("aria-expanded")).toBe("false");
    expect(step03Btn.getAttribute("aria-expanded")).toBe("false");

    // Click step (02)
    fireEvent.click(step02Btn);
    expect(step01Btn.getAttribute("aria-expanded")).toBe("false");
    expect(step02Btn.getAttribute("aria-expanded")).toBe("true");
    expect(within(liveCard).getByText("(02)")).toBeTruthy();
    expect(within(liveCard).getByText("Design System & Sprint Tuần")).toBeTruthy();
    expect(within(liveCard).getByText("72%")).toBeTruthy();

    // Click step (03)
    fireEvent.click(step03Btn);
    expect(step02Btn.getAttribute("aria-expanded")).toBe("false");
    expect(step03Btn.getAttribute("aria-expanded")).toBe("true");
    expect(within(liveCard).getByText("(03)")).toBeTruthy();
    expect(within(liveCard).getByText("Triển khai & Mở rộng Production")).toBeTruthy();
    expect(within(liveCard).getByText("100%")).toBeTruthy();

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

    // Switch VI -> EN and verify English founder roles & process strings
    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByText("How we work")).toBeTruthy();
    expect(within(liveCard).getByText("Production Launch & Scale")).toBeTruthy();
    expect(screen.getByText("Co-Founder · Product & Systems Architecture")).toBeTruthy();
    expect(screen.getByText("Co-Founder · Engineering & Platform Craft")).toBeTruthy();
  });

  it("renders inline Keycap CTA, 3-col footer links (brioclass.com, hdnodes.com, hdnodes.vn), and giant HDNodes wordmark", () => {
    render(
      <SiteProvider initialLocale="vi">
        <SiteHarness>
          <CtaFooter />
        </SiteHarness>
      </SiteProvider>
    );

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
    expect(brioLink.getAttribute("href")).toBe("https://brioclass.com");

    const comLink = screen.getByRole("link", { name: /^hdnodes\.com$/i });
    expect(comLink.getAttribute("href")).toBe("https://hdnodes.com");

    const vnLink = screen.getByRole("link", { name: /^hdnodes\.vn$/i });
    expect(vnLink.getAttribute("href")).toBe("https://hdnodes.vn");

    const mailLink = screen.getByRole("link", { name: /hello@hdnodes\.com/i });
    expect(mailLink.getAttribute("href")).toBe("mailto:hello@hdnodes.com");

    // Founder links in footer
    const daveLink = screen.getByRole("link", { name: /Dave Nguyen/i });
    const kelvinLink = screen.getByRole("link", { name: /Kelvin Pham/i });
    expect(daveLink.getAttribute("href")).toBe("#founders");
    expect(kelvinLink.getAttribute("href")).toBe("#founders");

    // Giant edge-to-edge HDNodes wordmark
    expect(screen.getByTestId("footer-giant-wordmark").textContent).toBe("HDNodes");

    // Switch VI -> EN
    fireEvent.click(screen.getByTestId("toggle-locale"));
    expect(screen.getByText("Launch your next product or")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Talk to HDNodes" })).toBeTruthy();
    expect(screen.getByText("Bespoke Software")).toBeTruthy();
    expect(
      screen.getByText("© 2026 HDNodes. Founded by Dave Nguyen & Kelvin Pham.")
    ).toBeTruthy();
  });
});
