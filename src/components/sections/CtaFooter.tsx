"use client";

import React from "react";
import Image from "next/image";
import { useSite } from "@/context/SiteContext";
import { KeycapButton } from "@/components/ds/Primitives";

interface FooterLinkItem {
  labelVi: string;
  labelEn: string;
  href: string;
  hrefVi?: string;
  hrefEn?: string;
  external?: boolean;
}

interface FooterColumn {
  headingVi: string;
  headingEn: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    headingVi: "Sản phẩm",
    headingEn: "Products",
    links: [
      {
        labelVi: "Brio Class",
        labelEn: "Brio Class",
        href: "https://brioclass.com",
        external: true,
      },
      {
        labelVi: "VGEO",
        labelEn: "VGEO",
        href: "https://vgeo.hdnodes.com/en",
        hrefVi: "https://vgeo.hdnodes.com/vi",
        hrefEn: "https://vgeo.hdnodes.com/en",
      },
      {
        labelVi: "HDNodes Lab",
        labelEn: "HDNodes Lab",
        href: "#products",
      },
    ],
  },
  {
    headingVi: "Dịch vụ",
    headingEn: "Services",
    links: [
      {
        labelVi: "Phần mềm may đo",
        labelEn: "Bespoke Software",
        href: "#bespoke",
      },
      {
        labelVi: "AI & Web Systems",
        labelEn: "AI & Web Systems",
        href: "#ecosystem",
      },
      {
        labelVi: "support@hdnodes.vn",
        labelEn: "support@hdnodes.com",
        href: "mailto:support@hdnodes.com",
        hrefVi: "mailto:support@hdnodes.vn",
        hrefEn: "mailto:support@hdnodes.com",
      },
    ],
  },
  {
    headingVi: "Công ty",
    headingEn: "Company",
    links: [
      {
        labelVi: "Dave Nguyen",
        labelEn: "Dave Nguyen",
        href: "#founders",
      },
      {
        labelVi: "Kelvin Pham",
        labelEn: "Kelvin Pham",
        href: "#founders",
      },
      {
        labelVi: "hdnodes.com",
        labelEn: "hdnodes.com",
        href: "https://hdnodes.com",
        external: true,
      },
      {
        labelVi: "hdnodes.vn",
        labelEn: "hdnodes.vn",
        href: "https://hdnodes.vn",
        external: true,
      },
    ],
  },
];

export function CtaFooter() {
  const { locale, openInquiry } = useSite();
  const isVi = locale === "vi";

  return (
    <>
      {/* ============================================================
          Section 8 · Inline Keycap Dark CTA Card
         ============================================================ */}
      <section
        aria-label={isVi ? "Khởi động dự án cùng HDNodes" : "Launch with HDNodes"}
        className="py-8 sm:py-12 bg-white"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div
            data-testid="final-cta-banner"
            style={{ backgroundColor: "#13121a" }}
            className="relative overflow-hidden rounded-[28px] hdn-obsidian-cta bg-[#13121a] py-16 sm:py-22 px-6 text-center text-white shadow-[0_28px_60px_-20px_rgba(21,23,28,0.45)] border border-white/[0.08]"
          >
            {/* Top specular rim highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            {/* Ambient royal violet glow behind inline keycap */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-[460px] h-[220px] rounded-full bg-[#7c45c5]/22 blur-3xl"
            />

            <h2 className="relative z-10 font-sans text-[32px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.15] text-white max-w-[960px] mx-auto">
              <span className="block">
                {isVi ? "Khởi động sản phẩm hoặc" : "Launch your next product or"}
              </span>
              <span className="mt-2 sm:mt-2.5 inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2.5">
                <span>{isVi ? "dự án" : "system"}</span>
                <KeycapButton
                  variant="light"
                  label={isVi ? "Liên hệ HDNodes" : "Talk to HDNodes"}
                  onClick={() => openInquiry("bespoke")}
                  className="align-middle my-0.5 tracking-normal"
                />
                <span>{isVi ? "ngay hôm nay" : "in weeks"}</span>
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* ============================================================
          Section 9 · Minimal 3-Col Footer + Giant Dawn Meadow Wordmark
         ============================================================ */}
      <footer className="bg-white border-t border-[#e5e1eb]/65 mt-6 sm:mt-10">
        {/* Top Footer */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Summary & Primary Action */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <a
              href="#"
              aria-label="HDNodes Home"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] rounded-lg"
            >
              <Image
                src="/brand/hdnodes-mark.png"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="h-[30px] w-[30px] rounded-[8.5px] ring-1 ring-[#5c2e92]/15 shadow-[0_2px_8px_rgba(92,46,146,0.2)] object-cover"
              />
              <span className="text-[19.5px] font-extrabold tracking-[-0.04em] text-[#15171c] leading-none">
                HDNodes
              </span>
            </a>

            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.55] font-semibold text-[#15171c] max-w-[390px]">
              {isVi
                ? "HDNodes — Công ty sản phẩm công nghệ & phần mềm may đo. Sở hữu Brio Class và VGEO."
                : "HDNodes — Software product company & bespoke engineering studio. Creator of Brio Class and VGEO."}
            </p>

            <p className="mt-1.5 text-[13px] font-medium text-[#5f6571]">
              hdnodes.com · hdnodes.vn
            </p>

            <div className="mt-5">
              <KeycapButton
                size="sm"
                variant="dark"
                label={isVi ? "Trao đổi dự án" : "Start a project"}
                onClick={() => openInquiry("bespoke")}
              />
            </div>
          </div>

          {/* Right 3 Clean Link Columns with Subtle Violet ↗ */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.headingEn}>
                <h3 className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-[#8a909b]">
                  {isVi ? col.headingVi : col.headingEn}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((item) => {
                    const resolvedHref = isVi
                      ? (item.hrefVi ?? item.href)
                      : (item.hrefEn ?? item.href);
                    return (
                      <li key={item.labelEn + item.href}>
                        <a
                          href={resolvedHref}
                          {...(item.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[#15171c] hover:text-[#5c2e92] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] rounded-xs"
                        >
                          <span>{isVi ? item.labelVi : item.labelEn}</span>
                          <span
                            aria-hidden="true"
                            className="text-[12.5px] text-[#7a44c2] transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
                          >
                            ↗
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bleed Wordmark Showcase over Dawn Wildflower Meadow */}
        <div className="relative w-full overflow-hidden pt-4">
          <Image
            src="/images/footer-horizon.jpg"
            alt=""
            aria-hidden="true"
            width={1920}
            height={1080}
            sizes="100vw"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
          />

          {/* Smooth Top White Fade into Misty Sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-white via-white/45 to-transparent"
          />

          {/* Giant Edge-to-Edge HDNodes Manrope ExtraBold Wordmark */}
          <div
            data-testid="footer-giant-wordmark"
            className="relative z-10 pt-3 sm:pt-5 pb-14 sm:pb-24 lg:pb-32 font-sans font-extrabold tracking-[-0.055em] leading-[0.84] text-[#15171c] select-none text-center w-full text-[18.5vw]"
          >
            HDNodes
          </div>

          {/* Subtle Readable Bottom Scrim & Copyright Bar */}
          <div className="relative z-10 bg-gradient-to-t from-[#121018]/82 via-[#121018]/54 to-transparent backdrop-blur-[2px] border-t border-white/15">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] sm:text-[13px] font-medium text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
              <span>hdnodes.com · hdnodes.vn</span>
              <span className="text-center sm:text-right">
                {isVi
                  ? "© 2026 HDNodes. Đồng sáng lập bởi Dave Nguyen & Kelvin Pham."
                  : "© 2026 HDNodes. Founded by Dave Nguyen & Kelvin Pham."}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
