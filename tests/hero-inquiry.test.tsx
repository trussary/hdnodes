import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { SiteProvider } from "@/context/SiteContext";
import { NavbarHero } from "@/components/sections/NavbarHero";
import { InquiryModal } from "@/components/sections/InquiryModal";
import { POST as postInquiry } from "@/app/api/inquiries/route";

function renderHeroWithModal() {
  return render(
    <SiteProvider initialLocale="vi">
      <NavbarHero />
      <InquiryModal />
    </SiteProvider>
  );
}

describe("Track T1 · NavbarHero & InquiryModal", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      writable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, String(v));
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
        clear: () => {
          store.clear();
        },
      },
    });
    document.documentElement.lang = "vi";
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders default Vietnamese hero, capabilities, and 7-item ecosystem strip", () => {
    renderHeroWithModal();

    // Brand logo & Vietnamese navigation
    expect(screen.getByRole("link", { name: "HDNodes" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Sản phẩm" }).getAttribute("href")).toBe("#products");
    expect(screen.getByRole("link", { name: "May đo" }).getAttribute("href")).toBe("#bespoke");
    expect(screen.getByRole("link", { name: "Hệ sinh thái" }).getAttribute("href")).toBe("#ecosystem");
    expect(screen.getByRole("link", { name: "Founders" }).getAttribute("href")).toBe("#founders");

    // Language switcher pill active state
    const switcher = screen.getByRole("group", { name: /Chuyển ngôn ngữ VI \/ EN/i });
    const viBtn = within(switcher).getByRole("button", { name: "VI" });
    const enBtn = within(switcher).getByRole("button", { name: "EN" });
    expect(viBtn.getAttribute("aria-pressed")).toBe("true");
    expect(enBtn.getAttribute("aria-pressed")).toBe("false");

    // H1 & concise typewriter lead
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toContain("Xây sản phẩm riêng.");
    expect(h1.textContent).toContain("May đo phần mềm chuẩn.");
    expect(
      screen.getByLabelText("Từ Brio Class, VGEO đến phần mềm thiết kế riêng cho doanh nghiệp.")
    ).toBeTruthy();

    // CTAs
    expect(screen.getByRole("button", { name: "Liên hệ ngay" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hợp tác cùng HDNodes" })).toBeTruthy();

    // 5 inline capabilities (Brio Class, then VGEO)
    expect(screen.getByText("Brio Class")).toBeTruthy();
    expect(screen.getByText("VGEO")).toBeTruthy();
    expect(screen.getByText("Product Lab")).toBeTruthy();
    expect(screen.getByText("Web & Mobile")).toBeTruthy();
    expect(screen.getByText("AI & Ops")).toBeTruthy();

    // 7-item ecosystem & domain strip
    expect(screen.getByText("hdnodes.com")).toBeTruthy();
    expect(screen.getByText("hdnodes.vn")).toBeTruthy();
    const brioLink = screen.getByRole("link", { name: /brioclass\.com/i });
    expect(brioLink.getAttribute("href")).toBe("https://brioclass.com");
    expect(brioLink.getAttribute("target")).toBe("_blank");
    const vgeoLink = screen.getByRole("link", { name: /vgeo\.hdnodes\.com/i });
    expect(vgeoLink.getAttribute("href")).toBe("https://vgeo.hdnodes.com/vi");
    expect(vgeoLink.getAttribute("target")).toBeNull();
    expect(screen.getByText("Next.js & React")).toBeTruthy();
    expect(screen.getByText("Python & AI")).toBeTruthy();
    expect(screen.getByText("Cloud Native")).toBeTruthy();
  });

  it("switches seamlessly from VI to EN across navigation, hero, and modal", () => {
    renderHeroWithModal();

    fireEvent.click(screen.getByRole("button", { name: "EN" }));

    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("link", { name: "Products" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Bespoke" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Ecosystem" })).toBeTruthy();

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toContain("Own software products.");
    expect(h1.textContent).toContain("Bespoke systems, built right.");
    expect(
      screen.getByLabelText(
        "Home of Brio Class, VGEO, and tailor-made enterprise software."
      )
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Start a project" })).toBeTruthy();

    // Open modal in EN and verify English copy & single-row 3-column topic tabs
    fireEvent.click(screen.getByRole("button", { name: "Build with HDNodes" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Start with HDNodes")).toBeTruthy();
    const tablist = within(dialog).getByRole("tablist");
    expect(tablist.className).toContain("grid-cols-3");
    expect(within(dialog).getByRole("tab", { name: "Bespoke" })).toBeTruthy();
    expect(within(dialog).getByRole("tab", { name: "Partnership" })).toBeTruthy();
    expect(within(dialog).getByRole("tab", { name: "Brio Class" })).toBeTruthy();
  });

  it("toggles the 3D Glossy Violet Pill Switch between Product Studio & Bespoke Lab in VI and EN", () => {
    renderHeroWithModal();

    const pillSwitch = screen.getByRole("switch");
    expect(pillSwitch.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByText(/Product Studio & Lab/i)).toBeTruthy();

    fireEvent.click(pillSwitch);

    expect(pillSwitch.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByText(/Bespoke Software Lab/i)).toBeTruthy();
    const h1Vi = screen.getByRole("heading", { level: 1 });
    expect(h1Vi.textContent).toContain("Phần mềm may đo,");
    expect(h1Vi.textContent).toContain("chuẩn mực đội làm sản phẩm.");
    expect(
      screen.getByLabelText("Thiết kế và lập trình hệ thống riêng trực tiếp cùng hai nhà sáng lập.")
    ).toBeTruthy();

    // Switch to EN while bespoke mode is active and verify balanced 2-line H1 + bespoke subtitle
    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    const h1En = screen.getByRole("heading", { level: 1 });
    expect(h1En.textContent).toContain("Bespoke software,");
    expect(h1En.textContent).toContain("built by product makers.");
    expect(
      screen.getByLabelText(
        "Tailor-made web, mobile, and AI systems engineered directly with our founders."
      )
    ).toBeTruthy();

    // Switch back to VI and toggle mobile menu drawer
    fireEvent.click(screen.getByRole("button", { name: "VI" }));
    const menuToggle = screen.getByRole("button", { name: /Mở menu điều hướng/i });
    fireEvent.click(menuToggle);
    expect(screen.getByRole("navigation", { name: /Menu di động/i })).toBeTruthy();
  });

  it("opens InquiryModal, switches topic pills, and closes on Escape or backdrop click", () => {
    renderHeroWithModal();

    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Hợp tác cùng HDNodes" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("aria-modal")).toBe("true");

    const bespokeTab = within(dialog).getByRole("tab", { name: "May đo" });
    const productTab = within(dialog).getByRole("tab", { name: "Sản phẩm" });
    const brioTab = within(dialog).getByRole("tab", { name: "Brio Class" });

    expect(bespokeTab.getAttribute("aria-selected")).toBe("true");
    fireEvent.click(productTab);
    expect(productTab.getAttribute("aria-selected")).toBe("true");
    expect(bespokeTab.getAttribute("aria-selected")).toBe("false");

    fireEvent.click(brioTab);
    expect(brioTab.getAttribute("aria-selected")).toBe("true");

    // Close via Escape key
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();

    // Reopen via navbar CTA and close via backdrop click
    fireEvent.click(screen.getByRole("button", { name: "Liên hệ ngay" }));
    const reopened = screen.getByRole("dialog");
    fireEvent.click(reopened.parentElement!);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("validates fields client-side and handles API validation errors cleanly", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    renderHeroWithModal();

    fireEvent.click(screen.getByRole("button", { name: "Hợp tác cùng HDNodes" }));
    const dialog = screen.getByRole("dialog");

    // Client-side validation catches invalid empty/short inputs before firing network requests
    fireEvent.change(within(dialog).getByLabelText(/Tên hoặc doanh nghiệp/i), {
      target: { value: "A" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email hoặc số điện thoại/i), {
      target: { value: "not-an-email" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: /Gửi yêu cầu/i }));

    const alerts = within(dialog).getAllByRole("alert");
    expect(alerts.length).toBe(2);
    expect(fetchSpy).not.toHaveBeenCalled();

    // Verify API route validation directly & server error mapping in UI
    const badApiReq = new Request("http://localhost/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: "bespoke", name: "Minh Tran", contact: "bad" }),
    });
    const badApiRes = await postInquiry(badApiReq);
    expect(badApiRes.status).toBe(400);

    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: "invalid_contact" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    );

    fireEvent.change(within(dialog).getByLabelText(/Tên hoặc doanh nghiệp/i), {
      target: { value: "Minh Tran" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email hoặc số điện thoại/i), {
      target: { value: "minh@company.vn" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: /Gửi yêu cầu/i }));

    await waitFor(() => {
      expect(within(dialog).getByRole("alert").textContent).toMatch(/email hoặc số điện thoại/i);
    });
  });

  it("rejects >120-char Name input with explicit 2–120 error instead of silent truncation (BUG-03)", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    renderHeroWithModal();

    fireEvent.click(screen.getByRole("button", { name: "Hợp tác cùng HDNodes" }));
    const dialog = screen.getByRole("dialog");

    const nameInput = within(dialog).getByLabelText(/Tên hoặc doanh nghiệp/i) as HTMLInputElement;
    expect(nameInput.getAttribute("maxLength")).toBeNull();

    const longName = "A".repeat(150);
    fireEvent.change(nameInput, { target: { value: longName } });
    expect(nameInput.value.length).toBe(150);

    fireEvent.change(within(dialog).getByLabelText(/Email hoặc số điện thoại/i), {
      target: { value: "minh@congty.vn" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: /Gửi yêu cầu/i }));

    const alert = within(dialog).getByRole("alert");
    expect(alert.textContent).toBe("Vui lòng nhập tên hợp lệ (2–120 ký tự).");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits inquiry via POST /api/inquiries, prevents double-submit, and shows tactile confirmation", async () => {
    let resolveFetch!: (res: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(
      (_input, init) =>
        new Promise<Response>((resolve) => {
          resolveFetch = async () => {
            const req = new Request("http://localhost/api/inquiries", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: init?.body as string,
            });
            const apiRes = await postInquiry(req);
            resolve(apiRes);
          };
        })
    );

    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    renderHeroWithModal();
    fireEvent.click(screen.getByRole("button", { name: "Hợp tác cùng HDNodes" }));
    const dialog = screen.getByRole("dialog");

    fireEvent.click(within(dialog).getByRole("tab", { name: "Sản phẩm" }));
    fireEvent.change(within(dialog).getByLabelText(/Tên hoặc doanh nghiệp/i), {
      target: { value: "Minh Tran · VietTech" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Email hoặc số điện thoại/i), {
      target: { value: "+84 901 234 567" },
    });
    fireEvent.change(within(dialog).getByLabelText(/Ghi chú ngắn/i), {
      target: { value: "Tích hợp hệ sinh thái SaaS B2B" },
    });

    const submitBtn = within(dialog).getByRole("button", { name: /Gửi yêu cầu/i });
    fireEvent.click(submitBtn);
    // Rapid second click must be ignored while loading
    fireEvent.click(submitBtn);
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const payload = JSON.parse(fetchSpy.mock.calls[0][1]?.body as string);
    expect(payload).toEqual({
      topic: "product",
      name: "Minh Tran · VietTech",
      contact: "+84 901 234 567",
      message: "Tích hợp hệ sinh thái SaaS B2B",
      locale: "vi",
    });

    // Resolve API response
    await (resolveFetch as unknown as () => Promise<void>)();

    await waitFor(() => {
      expect(within(dialog).getByText("Đã nhận thông tin")).toBeTruthy();
    });

    expect(within(dialog).getByText(/^HDN-/)).toBeTruthy();
    expect(within(dialog).getByText(/Dave Nguyen & Kelvin Pham/)).toBeTruthy();

    const mailtoLink = within(dialog).getByRole("link", { name: /support@hdnodes\.vn/i });
    expect(mailtoLink.getAttribute("href")).toContain("mailto:support@hdnodes.vn");

    const copyBtn = within(dialog).getByRole("button", { name: /Sao chép email/i });
    fireEvent.click(copyBtn);
    await waitFor(() => {
      expect(within(dialog).getByText("Đã sao chép")).toBeTruthy();
    });
  });
});
