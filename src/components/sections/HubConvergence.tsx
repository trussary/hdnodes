"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Blocks,
  Cpu,
  Globe,
  Layers,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { VGEO_COPY, vgeoHref } from "@/lib/vgeo";
import { useSite, type Locale } from "@/context/SiteContext";
import {
  BlurRevealHeading,
  GlossyIcon,
  SectionPill,
  TypewriterLead,
  type GlossyTone,
} from "@/components/ds/Primitives";

interface FrictionItem {
  label: string;
  tiltClass: string;
}

interface OutputNode {
  id: string;
  label: string;
  tone: GlossyTone;
  href?: string;
  /** Internal HDNodes product links (VGEO) open in the same tab. */
  sameTab?: boolean;
  icon: "sparkles" | "layers" | "blocks" | "cpu" | "globe" | "message";
}

interface HubCopy {
  pill: string;
  heading: [string, string];
  lead: string;
  beforeTag: string;
  afterTag: string;
  hubCaption: string;
  frictions: FrictionItem[];
  outputs: OutputNode[];
}

const COPY: Record<Locale, HubCopy> = {
  vi: {
    pill: "Rời rạc → Kết nối",
    heading: ["Từ công cụ phân mảnh", "đến lõi sản phẩm tinh gọn"],
    lead: "Gom quy trình phân mảnh về một lõi phần mềm đồng bộ.",
    beforeTag: "Công cụ rời rạc",
    afterTag: "Hệ sinh thái đồng bộ",
    hubCaption: "Lõi công nghệ HDNodes",
    frictions: [
      { label: "Excel rời rạc", tiltClass: "-rotate-3 lg:-rotate-5" },
      { label: "Chat trôi việc", tiltClass: "rotate-3 lg:rotate-4 lg:translate-y-1" },
      { label: "Nhập liệu tay", tiltClass: "rotate-2 lg:-translate-x-2" },
      { label: "File thất lạc", tiltClass: "-rotate-3 lg:-rotate-4" },
      { label: "App chắp vá", tiltClass: "-rotate-4 lg:-rotate-6" },
      { label: "Báo cáo chậm", tiltClass: "rotate-3 lg:rotate-5" },
      { label: "Quy trình ngắt quãng", tiltClass: "-rotate-2 lg:rotate-2 lg:-translate-x-1.5" },
    ],
    outputs: [
      {
        id: "brio-class",
        label: "Brio Class — AI EdTech Platform",
        tone: "violet",
        href: "https://brioclass.com",
        icon: "sparkles",
      },
      {
        id: "vgeo",
        label: VGEO_COPY.vi.hubLabel,
        tone: "magenta",
        href: vgeoHref("vi"),
        sameTab: true,
        icon: "message",
      },
      {
        id: "bespoke-ops",
        label: "Phần mềm vận hành may đo",
        tone: "jade",
        icon: "blocks",
      },
      {
        id: "ai-data",
        label: "Tự động hóa AI & Dữ liệu",
        tone: "ruby",
        icon: "cpu",
      },
      {
        id: "cross-platform",
        label: "Web, Mobile & API đồng bộ",
        tone: "blue",
        icon: "globe",
      },
    ],
  },
  en: {
    pill: "Before → After",
    heading: ["From scattered tools", "to connected software nodes"],
    lead: "Replace fragmented spreadsheets and chats with one unified software core.",
    beforeTag: "Fragmented inputs",
    afterTag: "Connected nodes",
    hubCaption: "Your software core",
    frictions: [
      { label: "Scattered spreadsheets", tiltClass: "-rotate-3 lg:-rotate-5" },
      { label: "Lost chat threads", tiltClass: "rotate-3 lg:rotate-4 lg:translate-y-1" },
      { label: "Manual data entry", tiltClass: "rotate-2 lg:-translate-x-2" },
      { label: "Misplaced files", tiltClass: "-rotate-3 lg:-rotate-4" },
      { label: "Disconnected apps", tiltClass: "-rotate-4 lg:-rotate-6" },
      { label: "Delayed reports", tiltClass: "rotate-3 lg:rotate-5" },
      { label: "Broken handoffs", tiltClass: "-rotate-2 lg:rotate-2 lg:-translate-x-1.5" },
    ],
    outputs: [
      {
        id: "brio-class",
        label: "Brio Class — AI EdTech Platform",
        tone: "violet",
        href: "https://brioclass.com",
        icon: "sparkles",
      },
      {
        id: "vgeo",
        label: VGEO_COPY.en.hubLabel,
        tone: "magenta",
        href: vgeoHref("en"),
        sameTab: true,
        icon: "message",
      },
      {
        id: "bespoke-ops",
        label: "Tailor-made Operational Software",
        tone: "jade",
        icon: "blocks",
      },
      {
        id: "ai-data",
        label: "AI & Data Workflow Automation",
        tone: "ruby",
        icon: "cpu",
      },
      {
        id: "cross-platform",
        label: "Unified Web, Mobile & APIs",
        tone: "blue",
        icon: "globe",
      },
    ],
  },
};

function renderNodeIcon(kind: OutputNode["icon"]) {
  switch (kind) {
    case "sparkles":
      return <Sparkles className="w-3.5 h-3.5 stroke-[2.3]" />;
    case "layers":
      return <Layers className="w-3.5 h-3.5 stroke-[2.3]" />;
    case "blocks":
      return <Blocks className="w-3.5 h-3.5 stroke-[2.3]" />;
    case "cpu":
      return <Cpu className="w-3.5 h-3.5 stroke-[2.3]" />;
    case "globe":
      return <Globe className="w-3.5 h-3.5 stroke-[2.3]" />;
    case "message":
      return <MessageSquareText className="w-3.5 h-3.5 stroke-[2.3]" />;
  }
}

const LEFT_ARCS_Y = [26, 72, 118, 164, 210, 256, 302];
const RIGHT_BRANCH_Y = [28, 96, 164, 232, 300];

export function HubConvergence() {
  const { locale } = useSite();
  const t = COPY[locale];

  return (
    <section
      id="ecosystem"
      data-section="hub-convergence"
      aria-label={t.pill}
      className="bg-white py-24 sm:py-32 relative overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center max-w-[660px] mx-auto mb-14 sm:mb-18">
          <SectionPill>{t.pill}</SectionPill>
          <BlurRevealHeading
            lines={t.heading}
            className="mt-5 text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.08]"
          />
          <TypewriterLead
            text={t.lead}
            className="mt-4 max-w-[520px] mx-auto"
          />
        </div>

        {/* 3-Part Convergence Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-0">
          {/* LEFT: Scattered Friction Pills + Converging Dashed Arcs */}
          <div className="flex flex-col lg:flex-row items-center lg:min-h-[328px]">
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-none mx-auto lg:mx-0 lg:flex-1">
              <div className="mb-3 lg:mb-0 flex justify-center lg:justify-end lg:absolute lg:-top-7 lg:right-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a909b]">
                  {t.beforeTag}
                </span>
              </div>
              <ul
                aria-label={t.beforeTag}
                className="flex flex-wrap justify-center lg:justify-end items-center gap-2.5 sm:gap-3 lg:gap-y-3.5 lg:gap-x-3 px-1"
              >
                {t.frictions.map((item) => (
                  <li
                    key={item.label}
                    className={`inline-flex items-center gap-2 bg-[#f3f2f7] text-[#464b56] border border-black/[0.05] shadow-sm rounded-xl px-3.5 sm:px-4 py-2 text-[13px] sm:text-[13.5px] font-semibold tracking-[-0.01em] transition-transform duration-300 hover:rotate-0 ${item.tiltClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#9d98ad] shrink-0"
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop Converging Dashed Arcs into Center Hub */}
            <div
              aria-hidden="true"
              className="hidden lg:block w-[72px] xl:w-[92px] h-[328px] shrink-0"
            >
              <svg
                viewBox="0 0 92 328"
                fill="none"
                className="w-full h-full overflow-visible"
              >
                {LEFT_ARCS_Y.map((y, idx) => (
                  <path
                    key={y}
                    d={`M ${idx % 2 === 0 ? 0 : 10} ${y} C 48 ${y}, 56 164, 92 164`}
                    stroke="#cbc6da"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                  />
                ))}
              </svg>
            </div>

            {/* Mobile Vertical Converging Connector */}
            <div aria-hidden="true" className="lg:hidden w-44 h-12 mx-auto mt-2">
              <svg viewBox="0 0 176 48" fill="none" className="w-full h-full">
                <path
                  d="M 26 2 C 26 26, 88 24, 88 45"
                  stroke="#cbc6da"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
                <path
                  d="M 88 2 L 88 45"
                  stroke="#cbc6da"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
                <path
                  d="M 150 2 C 150 26, 88 24, 88 45"
                  stroke="#cbc6da"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
                <circle cx="88" cy="44" r="3" fill="#9f7be0" />
              </svg>
            </div>
          </div>

          {/* CENTER: Tactile 3D Glossy Violet Cushion Hub Squircle */}
          <div className="relative flex flex-col items-center justify-center z-10">
            <div className="relative p-2.5 rounded-[42px] bg-gradient-to-b from-[#f7f3fd] to-[#ece4fa]/80 border border-[#5c2e92]/12 shadow-[0_26px_58px_-18px_rgba(92,46,146,0.34)]">
              {/* Desktop Left & Right Junction Ports */}
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#a888e4] shadow-xs"
              />
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#7c46c3] shadow-xs"
              />

              <div className="w-[144px] h-[144px] sm:w-[158px] sm:h-[158px] rounded-[34px] hdn-cushion-violet hdn-grid-overlay flex flex-col items-center justify-center gap-2.5 mx-auto relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/20 to-transparent"
                />
                <Image
                  src="/brand/hdnodes-mark.png"
                  alt="HDNodes emblem"
                  width={48}
                  height={48}
                  className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-[13px] ring-1 ring-white/35 shadow-[0_6px_16px_rgba(24,9,56,0.34)] object-cover"
                />
                <span className="relative z-10 text-[17px] sm:text-[18.5px] font-extrabold tracking-[-0.035em] text-white leading-none drop-shadow-[0_2px_8px_rgba(24,9,56,0.35)]">
                  HDNodes
                </span>
              </div>
            </div>

            <p className="mt-3 lg:mt-0 lg:absolute lg:top-[calc(100%+12px)] lg:left-1/2 lg:-translate-x-1/2 whitespace-nowrap inline-flex items-center px-3.5 py-1 rounded-full bg-[#f5f0fc] border border-[#5c2e92]/14 text-[12.5px] font-semibold tracking-[-0.01em] text-[#5c2e92]">
              {t.hubCaption}
            </p>
          </div>

          {/* RIGHT: Clean Orthogonal Dashed SVG Tree + 5 Crisp Frosted Pill Cards */}
          <div className="flex flex-col lg:flex-row lg:items-center w-full">
            {/* Mobile Vertical Orthogonal Branching Connector */}
            <div aria-hidden="true" className="lg:hidden w-52 h-12 mx-auto mt-1 mb-1">
              <svg viewBox="0 0 208 48" fill="none" className="w-full h-full">
                <path
                  d="M 104 2 V 22 M 36 46 V 30 Q 36 22 44 22 H 164 Q 172 22 172 30 V 46 M 104 22 V 46"
                  stroke="#ede7fa"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 104 2 V 22 M 36 46 V 30 Q 36 22 44 22 H 164 Q 172 22 172 30 V 46 M 104 22 V 46"
                  stroke="#b89ae8"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="hdn-dash-flow"
                />
                <circle cx="104" cy="22" r="3" fill="#8655c8" />
              </svg>
            </div>

            {/* Desktop Orthogonal Dashed SVG Tree */}
            <div
              aria-hidden="true"
              className="hidden lg:block w-[72px] xl:w-[88px] h-[328px] shrink-0"
            >
              <svg
                viewBox="0 0 88 328"
                fill="none"
                className="w-full h-full overflow-visible"
              >
                {/* Faint guide track underneath animated dashes */}
                <path
                  d="M 0 164 H 86 M 32 164 V 40 Q 32 28 44 28 H 86 M 32 164 V 108 Q 32 96 44 96 H 86 M 32 164 V 220 Q 32 232 44 232 H 86 M 32 164 V 288 Q 32 300 44 300 H 86"
                  stroke="#f0ebfa"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Animated dashed violet pulses */}
                <path
                  d="M 0 164 H 86"
                  stroke="#b89ae8"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="hdn-dash-flow"
                />
                <path
                  d="M 32 164 V 40 Q 32 28 44 28 H 86"
                  stroke="#b89ae8"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="hdn-dash-flow"
                />
                <path
                  d="M 32 164 V 108 Q 32 96 44 96 H 86"
                  stroke="#b89ae8"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="hdn-dash-flow"
                />
                <path
                  d="M 32 164 V 220 Q 32 232 44 232 H 86"
                  stroke="#b89ae8"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="hdn-dash-flow"
                />
                <path
                  d="M 32 164 V 288 Q 32 300 44 300 H 86"
                  stroke="#b89ae8"
                  strokeWidth="1.75"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="hdn-dash-flow"
                />
                <circle cx="32" cy="164" r="3.2" fill="#8655c8" />
                {RIGHT_BRANCH_Y.map((y) => (
                  <circle key={y} cx="85" cy={y} r="3" fill="#8655c8" />
                ))}
              </svg>
            </div>

            {/* 5 Structured Output Pill Cards */}
            <div className="w-full max-w-[420px] lg:max-w-none mx-auto lg:flex-1 relative">
              <div className="mb-2.5 lg:mb-0 flex justify-center lg:justify-start lg:absolute lg:-top-7 lg:left-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5c2e92]/75">
                  {t.afterTag}
                </span>
              </div>

              <ul aria-label={t.afterTag} className="flex flex-col gap-2.5 lg:gap-3">
                {t.outputs.map((node) => {
                  const cardClasses =
                    "group bg-gradient-to-r from-[#f8f7fc] to-white border border-[#5c2e92]/12 rounded-2xl px-4 py-3 lg:h-[56px] shadow-sm flex items-center justify-between gap-3 transition-all duration-200 hover:border-[#5c2e92]/28 hover:shadow-[0_10px_22px_-10px_rgba(92,46,146,0.2)]";

                  const content = (
                    <>
                      <span className="flex items-center gap-3 min-w-0">
                        <GlossyIcon tone={node.tone} size="sm">
                          {renderNodeIcon(node.icon)}
                        </GlossyIcon>
                        <span className="text-[13.5px] sm:text-[14px] font-bold tracking-[-0.015em] text-[#15171c] leading-snug">
                          {node.label}
                        </span>
                      </span>
                      {node.href ? (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-4 h-4 text-[#5c2e92] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full bg-[#8655c8]/80 ring-3 ring-[#8655c8]/15 shrink-0"
                        />
                      )}
                    </>
                  );

                  return (
                    <li key={node.id}>
                      {node.href ? (
                        <a
                          href={node.href}
                          {...(node.sameTab
                            ? {}
                            : { target: "_blank", rel: "noopener noreferrer" })}
                          className={cardClasses}
                        >
                          {content}
                        </a>
                      ) : (
                        <div className={cardClasses}>{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
