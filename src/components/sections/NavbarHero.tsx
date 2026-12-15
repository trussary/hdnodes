"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Cpu,
  Globe2,
  Layers,
  Menu,
  MessageSquareText,
  Sparkles,
  X,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { VgeoMark } from "@/components/brand/VgeoMark";
import { vgeoDomain, vgeoHref } from "@/lib/vgeo";
import {
  BlurRevealHeading,
  GlossyIcon,
  type GlossyTone,
  KeycapButton,
  TypewriterLead,
  useInViewport,
} from "@/components/ds/Primitives";

const NAV_ITEMS = [
  { href: "#products", vi: "Sản phẩm", en: "Products" },
  { href: "#bespoke", vi: "May đo", en: "Bespoke" },
  { href: "#ecosystem", vi: "Hệ sinh thái", en: "Ecosystem" },
  { href: "#founders", vi: "Founders", en: "Founders" },
] as const;

const CAPABILITIES: {
  id: string;
  label: string;
  tone: GlossyTone;
  pillar: "product" | "bespoke";
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "brio", label: "Brio Class", tone: "gold", pillar: "product", Icon: Sparkles },
  { id: "vgeo", label: "VGEO", tone: "violet", pillar: "product", Icon: MessageSquareText },
  { id: "lab", label: "Product Lab", tone: "violet", pillar: "product", Icon: Layers },
  { id: "web", label: "Web & Mobile", tone: "blue", pillar: "bespoke", Icon: Globe2 },
  { id: "ai", label: "AI & Ops", tone: "jade", pillar: "bespoke", Icon: Cpu },
];

function EcosystemGlyph({ kind }: { kind: "node" | "vn" | "brio" | "react" | "ai" | "cloud" }) {
  switch (kind) {
    case "node":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
          <rect x="2" y="2" width="12" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="5.5" cy="5.5" r="1.2" fill="currentColor" />
          <circle cx="10.5" cy="10.5" r="1.2" fill="currentColor" />
          <circle cx="10.5" cy="5.5" r="1.2" fill="currentColor" />
          <path d="M5.5 5.5L10.5 10.5M5.5 8H10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "vn":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2.4 8H13.6M8 2.2C9.7 4 9.7 12 8 13.8M8 2.2C6.3 4 6.3 12 8 13.8" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "brio":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
          <path
            d="M8 2L9.6 6.4L14 8L9.6 9.6L8 14L6.4 9.6L2 8L6.4 6.4L8 2Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
          <circle cx="8" cy="8" r="1.4" fill="currentColor" />
          <ellipse cx="8" cy="8" rx="6.2" ry="2.5" stroke="currentColor" strokeWidth="1.2" transform="rotate(30 8 8)" />
          <ellipse cx="8" cy="8" rx="6.2" ry="2.5" stroke="currentColor" strokeWidth="1.2" transform="rotate(-30 8 8)" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
          <path d="M8 2.2L13 5.1V10.9L8 13.8L3 10.9V5.1L8 2.2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <circle cx="8" cy="8" r="1.7" fill="currentColor" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
          <path
            d="M4.8 12.2H11.4C12.8 12.2 13.8 11.1 13.8 9.8C13.8 8.6 12.9 7.6 11.7 7.5C11.3 5.4 9.6 4 7.5 4C5.3 4 3.6 5.7 3.6 7.9C2.6 8.2 2 9.1 2 10.1C2 11.3 3.2 12.2 4.8 12.2Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function NavbarHero() {
  const { locale, setLocale, heroFocus, setHeroFocus, openInquiry } = useSite();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { ref: capsRef, visible: capsVisible } = useInViewport<HTMLDivElement>(0.1);

  const isVi = locale === "vi";
  const isBespoke = heroFocus === "bespoke";

  const headingLines = isVi
    ? isBespoke
      ? ["Phần mềm may đo,", "chuẩn mực đội làm sản phẩm."]
      : ["Xây sản phẩm riêng.", "May đo phần mềm chuẩn."]
    : isBespoke
    ? ["Bespoke software,", "built by product makers."]
    : ["Own software products.", "Bespoke systems, built right."];

  const leadText = isVi
    ? isBespoke
      ? "Thiết kế và lập trình hệ thống riêng trực tiếp cùng hai nhà sáng lập."
      : "Từ Brio Class, VGEO đến phần mềm thiết kế riêng cho doanh nghiệp."
    : isBespoke
    ? "Tailor-made web, mobile, and AI systems engineered directly with our founders."
    : "Home of Brio Class, VGEO, and tailor-made enterprise software.";

  const switchCaption = isVi
    ? isBespoke
      ? "Bespoke Software Lab · Phần mềm may đo"
      : "Product Studio & Lab · Sản phẩm & May đo"
    : isBespoke
    ? "Bespoke Software Lab"
    : "Product Studio & Lab";

  const navCtaLabel = isVi ? "Liên hệ ngay" : "Start a project";
  const heroCtaLabel = isVi ? "Hợp tác cùng HDNodes" : "Build with HDNodes";

  const handleToggleHeroFocus = () => {
    setHeroFocus(isBespoke ? "all" : "bespoke");
  };

  return (
    <header id="top" className="relative overflow-hidden bg-white">
      {/* Atmospheric Lavender-Cloud Backdrop fading seamlessly into #ffffff */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-0 h-[560px] sm:h-[650px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#e2dafb]/75 via-[#f2ecfa]/40 to-white" />
        <div className="relative w-full h-full">
          <Image
            src="/images/hero-clouds.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top opacity-95 hdn-cloud-drift"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/70 to-white" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/95 to-transparent" />
      </div>

      {/* Top Navigation Bar */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5">
        <div className="flex items-center justify-between gap-3 h-[54px]">
          {/* Brand Logo */}
          <a
            href="#top"
            aria-label="HDNodes"
            className="inline-flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] focus-visible:ring-offset-2"
          >
            <Image
              src="/brand/hdnodes-mark.png"
              alt=""
              aria-hidden="true"
              width={34}
              height={34}
              priority
              className="h-[30px] w-[30px] sm:h-[34px] sm:w-[34px] rounded-[9px] ring-1 ring-[#5c2e92]/15 shadow-[0_2px_8px_rgba(92,46,146,0.22)] object-cover"
            />
            <span className="text-[20px] sm:text-[21.5px] font-extrabold tracking-[-0.04em] text-[#15171c] leading-none">
              HDNodes
            </span>
          </a>

          {/* Centered Desktop Anchor Links */}
          <nav
            aria-label={isVi ? "Điều hướng chính" : "Primary navigation"}
            className="hidden md:flex items-center gap-7 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-semibold tracking-[-0.012em] text-[#15171c]/78 hover:text-[#5c2e92] transition-colors py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
              >
                {isVi ? item.vi : item.en}
              </a>
            ))}
          </nav>

          {/* Right Switcher Pill + Keycap CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={isVi ? "Chuyển ngôn ngữ VI / EN" : "Language switcher VI / EN"}
              className="inline-flex items-center p-[3px] rounded-full bg-white/80 backdrop-blur-md border border-[#5c2e92]/15 shadow-[inset_0_1px_2px_rgba(21,23,28,0.06),0_2px_8px_rgba(21,23,28,0.05)]"
            >
              <button
                type="button"
                onClick={() => setLocale("vi")}
                aria-pressed={isVi}
                className={`h-[28px] px-2.5 rounded-full text-[11.5px] font-bold tracking-[0.02em] cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] ${
                  isVi
                    ? "bg-gradient-to-b from-[#7a45c2] to-[#5c2e92] text-white shadow-[0_2px_6px_rgba(92,46,146,0.34),inset_0_1px_0_rgba(255,255,255,0.32)]"
                    : "text-[#464b56] hover:text-[#15171c]"
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={!isVi}
                className={`h-[28px] px-2.5 rounded-full text-[11.5px] font-bold tracking-[0.02em] cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] ${
                  !isVi
                    ? "bg-gradient-to-b from-[#7a45c2] to-[#5c2e92] text-white shadow-[0_2px_6px_rgba(92,46,146,0.34),inset_0_1px_0_rgba(255,255,255,0.32)]"
                    : "text-[#464b56] hover:text-[#15171c]"
                }`}
              >
                EN
              </button>
            </div>

            {!mobileMenuOpen && (
              <div className="hidden sm:block">
                <KeycapButton
                  size="sm"
                  label={navCtaLabel}
                  onClick={() => openInquiry("bespoke")}
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="hdn-mobile-nav"
              aria-label={
                mobileMenuOpen
                  ? isVi
                    ? "Đóng menu điều hướng"
                    : "Close navigation menu"
                  : isVi
                  ? "Mở menu điều hướng"
                  : "Open navigation menu"
              }
              className="md:hidden inline-flex items-center justify-center w-[38px] h-[38px] rounded-[11px] bg-white/85 backdrop-blur-md border border-[#5c2e92]/15 text-[#15171c] shadow-[0_2px_8px_rgba(21,23,28,0.06)] hover:bg-white cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 stroke-[2.2]" /> : <Menu className="w-4 h-4 stroke-[2.2]" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Menu Drawer (<768px) */}
        {mobileMenuOpen && (
          <div
            id="hdn-mobile-nav"
            className="md:hidden mt-3 rounded-2xl bg-white/96 backdrop-blur-xl border border-[#5c2e92]/14 p-4 shadow-[0_22px_48px_-14px_rgba(21,23,28,0.16)]"
          >
            <nav
              aria-label={isVi ? "Menu di động" : "Mobile navigation"}
              className="flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[15px] font-semibold tracking-[-0.015em] text-[#15171c] hover:bg-[#f2ecfa]/70 hover:text-[#5c2e92] transition-colors"
                >
                  {isVi ? item.vi : item.en}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-[#e5e1eb]/80">
              <KeycapButton
                size="sm"
                label={navCtaLabel}
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInquiry("bespoke");
                }}
                className="w-full justify-between"
              />
            </div>
          </div>
        )}
      </div>

      {/* Hero Centerpiece */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 text-center">
        {/* Signature 3D Glossy Violet Pill Switch (68x34px) + Micro-caption */}
        <div className="inline-flex flex-col items-center gap-2.5 mb-6 sm:mb-7">
          <div className="p-[3px] rounded-full bg-white/80 backdrop-blur-sm shadow-[0_4px_14px_rgba(92,46,146,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] border border-[#5c2e92]/12">
            <button
              type="button"
              role="switch"
              aria-checked={isBespoke}
              aria-label={
                isVi
                  ? "Chuyển tiêu điểm Studio: Sản phẩm riêng và Phần mềm may đo"
                  : "Toggle studio focus: Own Products and Bespoke Software"
              }
              onClick={handleToggleHeroFocus}
              className="relative block w-[68px] h-[34px] rounded-full cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] focus-visible:ring-offset-2 transition-all duration-300"
              style={{
                background: isBespoke
                  ? "linear-gradient(180deg, #8e5be0 0%, #6d38b5 50%, #4b227b 100%)"
                  : "linear-gradient(180deg, #9f70ea 0%, #7b46c3 50%, #5c2e92 100%)",
                boxShadow:
                  "inset 0 2px 3.5px rgba(255, 255, 255, 0.48), inset 0 -3px 6px rgba(27, 10, 58, 0.45), inset 0 0 0 1px rgba(255, 255, 255, 0.22), 0 10px 22px -6px rgba(92, 46, 146, 0.48), 0 2px 6px rgba(92, 46, 146, 0.22)",
              }}
            >
              {/* Subtle Recessed Optical Dots inside Track */}
              <span
                aria-hidden="true"
                className={`absolute top-1/2 -translate-y-1/2 left-[14px] w-[5px] h-[5px] rounded-full bg-white/45 transition-opacity duration-200 ${
                  isBespoke ? "opacity-90" : "opacity-0"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute top-1/2 -translate-y-1/2 right-[14px] w-[5px] h-[5px] rounded-full bg-[#ffc10f]/80 shadow-[0_0_6px_rgba(255,193,15,0.7)] transition-opacity duration-200 ${
                  isBespoke ? "opacity-0" : "opacity-95"
                }`}
              />

              {/* Tactile 3D White Sliding Thumb */}
              <span
                aria-hidden="true"
                className={`absolute top-[4px] left-[4px] w-[26px] h-[26px] rounded-full flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                  isBespoke ? "translate-x-[34px]" : "translate-x-0"
                }`}
                style={{
                  background: "linear-gradient(180deg, #ffffff 0%, #f3effa 100%)",
                  boxShadow:
                    "0 3px 8px rgba(20, 9, 44, 0.36), 0 1px 2px rgba(20, 9, 44, 0.22), inset 0 1.5px 1px #ffffff, inset 0 -1.5px 2px rgba(92, 46, 146, 0.16)",
                }}
              >
                <span
                  className={`w-[6px] h-[6px] rounded-full transition-colors duration-200 ${
                    isBespoke ? "bg-[#ffc10f]" : "bg-[#7a44c2]"
                  }`}
                />
              </span>
            </button>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[-0.01em] text-[#5c2e92] bg-[#f2ecfa]/80 border border-[#5c2e92]/12 px-3 py-1 rounded-full">
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${
                isBespoke ? "bg-[#ffc10f]" : "bg-[#8655c8]"
              }`}
            />
            {switchCaption}
          </span>
        </div>

        {/* Display H1 with Word-by-Word Gaussian Blur Reveal */}
        <BlurRevealHeading
          as="h1"
          lines={headingLines}
          className="max-w-[980px] mx-auto text-[40px] sm:text-[58px] lg:text-[68px] leading-[1.03]"
        />

        {/* Concise 1-Line Typewriter Subtitle */}
        <div className="mt-5 sm:mt-6 max-w-[680px] mx-auto">
          <TypewriterLead text={leadText} className="text-center" />
        </div>

        {/* Centered Primary Keycap CTA */}
        <div className="mt-7 sm:mt-8 flex justify-center">
          <KeycapButton
            label={heroCtaLabel}
            onClick={() => openInquiry("bespoke")}
          />
        </div>

        {/* 5 Staggered Inline Capability Items (delay: i * 85ms) */}
        <div
          ref={capsRef}
          className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:gap-x-7"
        >
          {CAPABILITIES.map(({ id, label, tone, pillar, Icon }, i) => {
            const emphasized = isBespoke && pillar === "bespoke";
            return (
              <div
                key={id}
                style={{
                  transitionDelay: `${i * 85}ms`,
                }}
                className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  capsVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                } ${
                  emphasized
                    ? "bg-[#f2ecfa] ring-1 ring-[#5c2e92]/20"
                    : "bg-transparent"
                }`}
              >
                <GlossyIcon tone={tone} size="xs">
                  <Icon className="w-3 h-3 stroke-[2.4]" />
                </GlossyIcon>
                <span className="text-[13.5px] font-semibold tracking-[-0.015em] text-[#15171c]">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Width 1px Hairline Divider + 7-Item Ecosystem & Domain Strip */}
      <div className="relative z-10 w-full border-t border-[#e5e1eb]/80 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <ul
            aria-label={isVi ? "Hệ sinh thái & Nền tảng công nghệ" : "Ecosystem & Technology Stack"}
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-y-3.5 gap-x-4 items-center justify-items-center"
          >
            <li className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#15171c] transition-colors select-none">
              <EcosystemGlyph kind="node" />
              <span>hdnodes.com</span>
            </li>
            <li className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#15171c] transition-colors select-none">
              <EcosystemGlyph kind="vn" />
              <span>hdnodes.vn</span>
            </li>
            <li>
              <a
                href="https://brioclass.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#5c2e92] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
              >
                <EcosystemGlyph kind="brio" />
                <span>brioclass.com</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
            <li>
              <a
                href={vgeoHref(locale)}
                aria-label={isVi ? "Dùng thử VGEO (vgeo.hdnodes.vn)" : "Try VGEO (vgeo.hdnodes.com)"}
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#5c2e92] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
              >
                <VgeoMark className="w-3.5 h-3.5 shrink-0" />
                <span>{vgeoDomain(locale)}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#15171c] transition-colors select-none">
              <EcosystemGlyph kind="react" />
              <span>Next.js &amp; React</span>
            </li>
            <li className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#15171c] transition-colors select-none">
              <EcosystemGlyph kind="ai" />
              <span>Python &amp; AI</span>
            </li>
            <li className="inline-flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.02em] text-[#5f6571] hover:text-[#15171c] transition-colors select-none">
              <EcosystemGlyph kind="cloud" />
              <span>Cloud Native</span>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
