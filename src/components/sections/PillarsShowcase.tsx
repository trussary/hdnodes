"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ListChecks,
  MessageSquareText,
  Users,
  LineChart,
  Sparkles,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { VgeoMark } from "@/components/brand/VgeoMark";
import { VGEO_COPY, vgeoDomain, vgeoHref } from "@/lib/vgeo";
import {
  BlurRevealHeading,
  GlossyIcon,
  GlossyTone,
  SectionPill,
  TypewriterLead,
} from "@/components/ds/Primitives";

interface BrioFeatureRow {
  id: string;
  title: string;
  tag: { vi: string; en: string };
  tone: GlossyTone;
  icon: "curriculum" | "copilot" | "profile";
}

const BRIO_ROWS: BrioFeatureRow[] = [
  {
    id: "ielts-cefr",
    title: "IELTS & CEFR",
    tag: { vi: "Khung chuẩn quốc tế", en: "Aligned curriculum" },
    tone: "violet",
    icon: "curriculum",
  },
  {
    id: "ai-draft",
    title: "AI Teacher Draft",
    tag: { vi: "Soạn bài tức thì", en: "Co-pilot lesson prep" },
    tone: "gold",
    icon: "copilot",
  },
  {
    id: "skill-profile",
    title: "Skill Profile",
    tag: { vi: "Hồ sơ 4 kỹ năng", en: "4-skill analytics" },
    tone: "violet",
    icon: "profile",
  },
];

interface VgeoFeatureRow {
  id: string;
  title: { vi: string; en: string };
  tag: { vi: string; en: string };
  tone: GlossyTone;
  icon: "ask" | "rivals" | "fix";
}

const VGEO_ROWS: VgeoFeatureRow[] = [
  {
    id: "recommended",
    title: { vi: "ChatGPT & Gemini", en: "ChatGPT & Gemini" },
    tag: { vi: "Có gợi ý bạn không?", en: "Do they recommend you?" },
    tone: "violet",
    icon: "ask",
  },
  {
    id: "instead",
    title: { vi: "Ai được gợi ý thay bạn", en: "Who they pick instead" },
    tag: { vi: "Đối thủ đang được nhắc", en: "Competitors named by AI" },
    tone: "gold",
    icon: "rivals",
  },
  {
    id: "fix",
    title: { vi: "Việc cần làm", en: "What to fix" },
    tag: { vi: "Để được nhắc đến", en: "To get recommended" },
    tone: "violet",
    icon: "fix",
  },
];

function VgeoRowIcon({ kind }: { kind: VgeoFeatureRow["icon"] }) {
  if (kind === "ask") return <MessageSquareText className="w-3.5 h-3.5 stroke-[2.3]" />;
  if (kind === "rivals") return <Users className="w-3.5 h-3.5 stroke-[2.3]" />;
  return <ListChecks className="w-3.5 h-3.5 stroke-[2.3]" />;
}

interface LabNodeRow {
  id: string;
  label: string;
  badge: { vi: string; en: string };
  kind: "check" | "spark";
}

const LAB_PIPELINE: LabNodeRow[] = [
  {
    id: "brio",
    label: "Brio Class",
    badge: { vi: "Live", en: "Live" },
    kind: "check",
  },
  {
    id: "vgeo",
    label: "VGEO",
    badge: { vi: "Thí điểm", en: "Pilot" },
    kind: "check",
  },
  {
    id: "nodeflow",
    label: "NodeFlow AI",
    badge: { vi: "Đang ươm", en: "In Lab" },
    kind: "spark",
  },
  {
    id: "coreui",
    label: "Core UI Kit",
    badge: { vi: "Dùng chung", en: "Shared" },
    kind: "check",
  },
  {
    id: "nextsaas",
    label: "Next SaaS",
    badge: { vi: "2027", en: "2027" },
    kind: "spark",
  },
];

function BrioRowIcon({ kind }: { kind: BrioFeatureRow["icon"] }) {
  if (kind === "curriculum") return <BookOpen className="w-3.5 h-3.5 stroke-[2.3]" />;
  if (kind === "copilot") return <Sparkles className="w-3.5 h-3.5 stroke-[2.3]" />;
  return <LineChart className="w-3.5 h-3.5 stroke-[2.3]" />;
}

export function PillarsShowcase() {
  const { locale, heroFocus, openInquiry } = useSite();
  const [activeBrioRow, setActiveBrioRow] = useState<string>("ielts-cefr");
  const [activeVgeoRow, setActiveVgeoRow] = useState<string>("recommended");
  const [activeLabNode, setActiveLabNode] = useState<string>("brio");
  const [labConfirmed, setLabConfirmed] = useState<boolean>(false);

  const isVi = locale === "vi";

  const copy = {
    pill: isVi ? "Năng lực cốt lõi" : "Core pillars",
    heading: isVi
      ? ["Hai hướng đi,", "một chuẩn kỹ thuật"]
      : ["Two pillars,", "one engineering bar"],
    lead: isVi
      ? "Phát triển sản phẩm riêng và may đo phần mềm chuẩn mực."
      : "We build our own flagship products and engineer bespoke enterprise software.",
    card1: {
      title: "Brio Class",
      desc: isVi
        ? "Không gian làm việc AI cho giáo viên IELTS, CEFR và TOEIC."
        : "Our owned AI workspace built for IELTS, CEFR, and TOEIC teachers.",
      visitAria: isVi ? "Mở Brio Class (brioclass.com)" : "Visit Brio Class (brioclass.com)",
      more: isVi ? "Tìm hiểu Brio Class" : "About Brio Class",
    },
    vgeo: {
      ...VGEO_COPY[locale],
      href: vgeoHref(locale),
      visitAria: isVi ? "Dùng thử VGEO (vgeo.hdnodes.vn)" : "Try VGEO (vgeo.hdnodes.com)",
      rowsAria: isVi ? "Các bước kiểm tra VGEO" : "VGEO check steps",
      more: isVi ? "Tìm hiểu VGEO" : "About VGEO",
    },
    card2: {
      header: isVi ? "Lộ trình sản phẩm" : "Product roadmap",
      count: "5 nodes",
      pillBtn: "HDNodes Lab",
      pillConfirmed: isVi ? "Đã xác nhận" : "Stage ready",
      title: isVi ? "Hệ sản phẩm tiếp nối" : "Multi-Product Lab",
      desc: isVi
        ? "Kiến tạo loạt sản phẩm SaaS và AI chuyên biệt mới."
        : "Expanding our owned ecosystem of vertical SaaS and applied AI products.",
    },
    card3: {
      clientTag: isVi ? "Khách hàng · Doanh nghiệp" : "Client · Enterprise",
      clientMsg: isVi
        ? "Cần hệ thống vận hành & AI riêng"
        : "Need a custom operations & AI system",
      founderTag: "HDNodes Founders",
      founderMsg: isVi
        ? "Kiến trúc gọn, demo ngay tuần này"
        : "Clean architecture, live demo this week",
      milestone: isVi
        ? "✓ Bàn giao Sprint đúng hạn"
        : "✓ Production Sprint Ready",
      milestoneCta: isVi ? "Đặt lịch" : "Scope",
      title: isVi ? "Phần mềm may đo" : "Bespoke Software",
      desc: isVi
        ? "May đo web, mobile và AI sát bài toán doanh nghiệp."
        : "Tailor-made web, mobile, and AI systems engineered directly with our founders.",
      more: isVi ? "Xem dịch vụ may đo" : "See bespoke services",
    },
  };

  const handleConfirmLab = () => {
    const idx = LAB_PIPELINE.findIndex((item) => item.id === activeLabNode);
    const nextIdx = (idx + 1) % LAB_PIPELINE.length;
    setActiveLabNode(LAB_PIPELINE[nextIdx].id);
    setLabConfirmed(true);
  };

  return (
    <section
      id="products"
      aria-labelledby="pillars-heading"
      className="relative bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-[640px] text-center flex flex-col items-center">
          <SectionPill>{copy.pill}</SectionPill>
          <div id="pillars-heading" className="mt-4">
            <BlurRevealHeading
              lines={copy.heading}
              className="text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.07]"
            />
          </div>
          <TypewriterLead
            text={copy.lead}
            className="mt-4 max-w-[500px] text-center"
          />
        </div>

        {/* 2×2 Interactive Showcase Grid: products (Brio Class, VGEO) first, then Lab + Bespoke */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* CARD 1: Brio Class (Owned Flagship Product) */}
          <article className="hdn-card-soft rounded-[26px] p-6 sm:p-7 border border-[#15171c]/[0.06] flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(92,46,146,0.14)]">
            <div className="min-h-[250px] rounded-[20px] bg-[#f3f1f9]/75 border border-[#5c2e92]/[0.07] p-3 sm:p-3.5 flex flex-col justify-center">
              <div className="hdn-widget-float rounded-[18px] p-3.5 sm:p-4">
                {/* Authentic Brio Header */}
                <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-[#15171c]/[0.06]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#f6f1ff] to-[#ebe2fc] border border-[#5c2e92]/15 flex items-center justify-center shrink-0 overflow-hidden shadow-[inset_0_1px_0_#ffffff]">
                      <Image
                        src="/brand/mk-07-owl-cheer.webp"
                        alt="Brio Class mascot"
                        width={34}
                        height={34}
                        className="w-[34px] h-[34px] object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[14.5px] tracking-[-0.02em] text-[#15171c] leading-snug">
                          Brio Class
                        </span>
                      </div>
                      <a
                        href="https://brioclass.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={copy.card1.visitAria}
                        className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#5c2e92] hover:text-[#2c225f] transition-colors"
                      >
                        <span>brioclass.com</span>
                        <ArrowUpRight className="w-3 h-3 stroke-[2.4]" />
                      </a>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eafaf1] border border-[#177e4b]/15 text-[#146c40] text-[10.5px] font-bold tracking-[0.04em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1ca85c]" />
                    LIVE
                  </span>
                </div>

                {/* 3 Interactive Feature Rows */}
                <div className="mt-2.5 space-y-1.5" role="group" aria-label="Brio Class modules">
                  {BRIO_ROWS.map((row) => {
                    const isSelected = activeBrioRow === row.id;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveBrioRow(row.id)}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[13px] text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-[#f4effc] ring-1 ring-[#5c2e92]/20 shadow-[0_2px_8px_rgba(92,46,146,0.08)]"
                            : "bg-[#faf9fc] hover:bg-[#f5f3fa]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <GlossyIcon tone={row.tone} size="sm" className="!rounded-full">
                            <BrioRowIcon kind={row.icon} />
                          </GlossyIcon>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-bold tracking-[-0.015em] text-[#15171c] leading-snug">
                              {row.title}
                            </span>
                            <span className="block text-[11px] font-medium text-[#5f6571] leading-snug">
                              {isVi ? row.tag.vi : row.tag.en}
                            </span>
                          </span>
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full bg-[#15171c] text-white shrink-0 inline-flex items-center justify-center shadow-[0_3px_8px_rgba(21,23,28,0.24)] transition-transform duration-200 ${
                            isSelected ? "translate-x-0.5 bg-[#5c2e92]" : ""
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.3]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Title + 1-line Description */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[#15171c]">
                  {copy.card1.title}
                </h3>
                <a
                  href="https://brioclass.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] font-semibold text-[#5c2e92] hover:underline inline-flex items-center gap-0.5"
                >
                  brioclass.com
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#464b56] font-medium">
                {copy.card1.desc}
              </p>
              <a
                href="/brio-class"
                className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5c2e92] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] rounded-xs"
              >
                {copy.card1.more}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          {/* CARD 1b: VGEO (Owned Product #2, Pilot) */}
          <article
            data-testid="product-card-vgeo"
            className="hdn-card-soft rounded-[26px] p-6 sm:p-7 border border-[#15171c]/[0.06] flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(92,46,146,0.14)]"
          >
            <div className="min-h-[250px] rounded-[20px] bg-[#f3f1f9]/75 border border-[#5c2e92]/[0.07] p-3 sm:p-3.5 flex flex-col justify-center">
              <div className="hdn-widget-float rounded-[18px] p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-[#15171c]/[0.06]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#ffffff] to-[#f4f1fa] border border-[#5c2e92]/15 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_#ffffff]">
                      <VgeoMark className="w-[24px] h-[24px]" title="VGEO logo" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-[14.5px] tracking-[-0.02em] text-[#15171c] leading-snug">
                          VGEO
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#fff8e1] border border-[#b98500]/20 text-[#7a5600] text-[10px] font-bold tracking-[0.04em] uppercase whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ffc10f]" />
                          {copy.vgeo.status}
                        </span>
                      </div>
                      <a
                        href={copy.vgeo.href}
                        aria-label={copy.vgeo.visitAria}
                        className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#5c2e92] hover:text-[#2c225f] transition-colors"
                      >
                        <span>{vgeoDomain(locale)}</span>
                        <ArrowUpRight className="w-3 h-3 stroke-[2.4]" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 space-y-1.5" role="group" aria-label={copy.vgeo.rowsAria}>
                  {VGEO_ROWS.map((row) => {
                    const isSelected = activeVgeoRow === row.id;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveVgeoRow(row.id)}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[13px] text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-[#f4effc] ring-1 ring-[#5c2e92]/20 shadow-[0_2px_8px_rgba(92,46,146,0.08)]"
                            : "bg-[#faf9fc] hover:bg-[#f5f3fa]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <GlossyIcon tone={row.tone} size="sm" className="!rounded-full">
                            <VgeoRowIcon kind={row.icon} />
                          </GlossyIcon>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-bold tracking-[-0.015em] text-[#15171c] leading-snug">
                              {isVi ? row.title.vi : row.title.en}
                            </span>
                            <span className="block text-[11px] font-medium text-[#5f6571] leading-snug">
                              {isVi ? row.tag.vi : row.tag.en}
                            </span>
                          </span>
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full bg-[#15171c] text-white shrink-0 inline-flex items-center justify-center shadow-[0_3px_8px_rgba(21,23,28,0.24)] transition-transform duration-200 ${
                            isSelected ? "translate-x-0.5 bg-[#5c2e92]" : ""
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.3]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[#15171c]">VGEO</h3>
                <a
                  href={copy.vgeo.href}
                  className="text-[12.5px] font-semibold text-[#5c2e92] hover:underline inline-flex items-center gap-0.5"
                >
                  {copy.vgeo.cta}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#464b56] font-medium">
                {copy.vgeo.short}
              </p>
              <p className="mt-1 text-[12.5px] leading-[1.45] text-[#5f6571] font-medium">
                {copy.vgeo.meta}
              </p>
              <a
                href="/vgeo"
                className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5c2e92] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] rounded-xs"
              >
                {copy.vgeo.more}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          {/* CARD 2: Hệ sản phẩm tiếp nối / Multi-Product Lab */}
          <article className="hdn-card-soft rounded-[26px] p-6 sm:p-7 border border-[#15171c]/[0.06] flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(92,46,146,0.14)]">
            <div className="min-h-[250px] rounded-[20px] bg-[#f3f1f9]/75 border border-[#5c2e92]/[0.07] p-3 sm:p-3.5 flex flex-col justify-between gap-2.5">
              <div className="hdn-widget-float rounded-[18px] p-3.5">
                {/* Mini Studio Nodes Thumbnail Header */}
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-[#15171c]/[0.06]">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-[8px] overflow-hidden ring-1 ring-[#15171c]/10 shrink-0">
                      <Image
                        src="/images/studio-nodes.jpg"
                        alt="HDNodes Product Lab crystal lattice"
                        width={28}
                        height={28}
                        className="w-7 h-7 object-cover"
                      />
                    </div>
                    <span className="text-[12.5px] font-bold tracking-[-0.015em] text-[#15171c] leading-snug">
                      {copy.card2.header}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-[#f2ecfa] text-[#5c2e92] shrink-0">
                    {copy.card2.count}
                  </span>
                </div>

                {/* 4 Pipeline Rows — Crisp Left Name + Compact Right Tag, Zero Truncation */}
                <div className="space-y-1" role="group" aria-label="HDNodes product pipeline">
                  {LAB_PIPELINE.map((node) => {
                    const active = activeLabNode === node.id;
                    const isLive = node.id === "brio";
                    const isPilot = node.id === "vgeo";
                    return (
                      <button
                        key={node.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setActiveLabNode(node.id);
                          setLabConfirmed(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[11px] text-left transition-all duration-150 cursor-pointer ${
                          active
                            ? "bg-[#f4effc] ring-1 ring-[#5c2e92]/20"
                            : "hover:bg-[#f7f6fb]"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-5 h-5 rounded-full shrink-0 inline-flex items-center justify-center text-white transition-colors ${
                              active ? "bg-[#5c2e92]" : "bg-[#15171c]"
                            }`}
                          >
                            {node.kind === "check" ? (
                              <Check className="w-3 h-3 stroke-[2.7]" />
                            ) : (
                              <Sparkles className="w-2.5 h-2.5 stroke-[2.3]" />
                            )}
                          </span>
                          <span className="text-[12.5px] font-semibold tracking-[-0.015em] text-[#15171c] leading-snug">
                            {node.label}
                          </span>
                        </span>
                        <span
                          className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full shrink-0 tabular-nums ${
                            isLive
                              ? "bg-[#eafaf1] text-[#146c40]"
                              : isPilot
                              ? "bg-[#fff8e1] text-[#7a5600]"
                              : "bg-[#f4f2f8] text-[#5f6571]"
                          }`}
                        >
                          {isVi ? node.badge.vi : node.badge.en}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Docked Bottom-Right Dark Keycap Floating Pill (Zero Row-4 Overlap) */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleConfirmLab}
                  className="inline-flex items-center gap-2 h-[36px] pl-3.5 pr-[4px] rounded-[11px] bg-gradient-to-b from-[#272730] to-[#131318] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_22px_-6px_rgba(21,23,28,0.42)] hover:from-[#302f3c] hover:to-[#181720] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span className="text-[12px] font-semibold tracking-[-0.01em] whitespace-nowrap">
                    {copy.card2.pillBtn}
                    {labConfirmed ? ` · ${copy.card2.pillConfirmed}` : ""}
                  </span>
                  <span className="w-[28px] h-[28px] rounded-[7.5px] inline-flex items-center justify-center bg-gradient-to-br from-[#a87bf0] via-[#753fbd] to-[#5c2e92] text-white shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.55),inset_0_-2px_3px_rgba(29,12,62,0.4)]">
                    <Check className="w-3.5 h-3.5 stroke-[2.7]" />
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Title + 1-line Description */}
            <div className="mt-6">
              <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[#15171c]">
                {copy.card2.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#464b56] font-medium">
                {copy.card2.desc}
              </p>
            </div>
          </article>

          {/* CARD 3: Phần mềm may đo / Bespoke Software */}
          <article
            className={`hdn-card-soft rounded-[26px] p-6 sm:p-7 border flex flex-col justify-between transition-all duration-300 hover:shadow-[0_24px_48px_-20px_rgba(92,46,146,0.14)] ${
              heroFocus === "bespoke"
                ? "border-[#8655c8]/45 ring-2 ring-[#8655c8]/20"
                : "border-[#15171c]/[0.06]"
            }`}
          >
            <div className="min-h-[250px] rounded-[20px] bg-[#f3f1f9]/75 border border-[#5c2e92]/[0.07] p-3 sm:p-3.5 flex flex-col justify-between gap-2.5">
              {/* Client White Floating Message Bubble */}
              <div className="self-start max-w-[92%] hdn-widget-float rounded-[17px] rounded-bl-[5px] px-3.5 py-2.5">
                <span className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#5f6571]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffc10f]" />
                  {copy.card3.clientTag}
                </span>
                <p className="mt-1 text-[13px] font-bold tracking-[-0.015em] text-[#15171c] leading-snug">
                  “{copy.card3.clientMsg}”
                </p>
              </div>

              {/* Glossy Violet Gradient Founder Reply Bubble */}
              <div className="self-end max-w-[92%] hdn-cushion-violet rounded-[17px] rounded-br-[5px] px-3.5 py-2.5 text-white">
                <span className="flex items-center gap-1.5 text-[10.5px] font-semibold text-white/85">
                  <Image
                    src="/brand/hdnodes-mark.png"
                    alt="HDNodes mark"
                    width={16}
                    height={16}
                    className="w-[16px] h-[16px] rounded-[4.5px] object-cover"
                  />
                  {copy.card3.founderTag}
                </span>
                <p className="mt-1 text-[13px] font-bold tracking-[-0.015em] text-white leading-snug">
                  “{copy.card3.founderMsg}”
                </p>
              </div>

              {/* Crisp White Completed Milestone Card — Zero Truncation */}
              <button
                type="button"
                onClick={() => openInquiry("bespoke")}
                className="w-full hdn-widget-float rounded-[15px] px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#fcfaff] active:scale-[0.99] transition-all cursor-pointer group"
              >
                <span className="text-[12px] font-bold tracking-[-0.015em] text-[#15171c] leading-snug">
                  {copy.card3.milestone}
                </span>
                <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-[#5c2e92] bg-[#f2ecfa] px-2.5 py-1 rounded-full group-hover:bg-[#5c2e92] group-hover:text-white transition-colors">
                  {copy.card3.milestoneCta}
                  <ArrowRight className="w-3 h-3 stroke-[2.4]" />
                </span>
              </button>
            </div>

            {/* Bottom Title + 1-line Description */}
            <div className="mt-6">
              <h3 className="text-[20px] font-bold tracking-[-0.03em] text-[#15171c]">
                {copy.card3.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#464b56] font-medium">
                {copy.card3.desc}
              </p>
              <a
                href="/services"
                className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5c2e92] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] rounded-xs"
              >
                {copy.card3.more}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
