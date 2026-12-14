"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import {
  AnimatedCounter,
  BlurRevealHeading,
  SectionPill,
  TypewriterLead,
} from "@/components/ds/Primitives";

type StackCardId = "brio" | "bespoke" | "saas";

const RELEASE_ITEMS = [
  {
    id: "r4",
    version: "v2.4",
    vi: "AI Workflow & Admin",
    en: "AI Workflow & Admin",
    meta: "Sprint 4",
  },
  {
    id: "r3",
    version: "v2.3",
    vi: "Phân quyền & Bảo mật",
    en: "RBAC & Security",
    meta: "Sprint 3",
  },
  {
    id: "r2",
    version: "v2.2",
    vi: "Kiến trúc Core & API",
    en: "Core System & API",
    meta: "Sprint 2",
  },
];

const DEPLOY_ROWS = [
  {
    id: "edge",
    vi: "Triển khai Zero-downtime",
    en: "Zero-downtime Deploy",
    stat: "18ms",
  },
  {
    id: "ci",
    vi: "Kiểm thử tự động & CI",
    en: "Automated CI & Tests",
    stat: "100%",
  },
  {
    id: "obs",
    vi: "Giám sát & Sao lưu 24/7",
    en: "24/7 Telemetry & Backup",
    stat: "SLA",
  },
];

export function CraftSplitMetrics() {
  const { locale, openInquiry } = useSite();
  const [activeStack, setActiveStack] = useState<StackCardId>("bespoke");
  const [sprintStep, setSprintStep] = useState<number>(4);
  const [activeReleaseIdx, setActiveReleaseIdx] = useState<number>(0);
  const [reliabilityPing, setReliabilityPing] = useState<boolean>(false);

  const isVi = locale === "vi";

  const copy = {
    pill: isVi ? "Chuẩn mực kỹ thuật" : "Product craft",
    heading: isVi
      ? ["Gọn từ giao diện,", "vững từ kiến trúc"]
      : ["Clean interfaces,", "resilient architecture"],
    lead: isVi
      ? "Kiến trúc chuẩn sản phẩm cho từng hệ thống phần mềm may đo."
      : "Every bespoke system shares the exact engineering bar of our own products.",
    benchmark: isVi
      ? "Đối chiếu từ dự án thực tế"
      : "Measured across live HDNodes builds",
    row1: {
      meta: "Studio: HDNodes · Flagship: Brio · Stack: AI + Web",
      cards: [
        {
          id: "brio" as StackCardId,
          title: "Brio Class EdTech",
          sub: isVi ? "brioclass.com · Sản phẩm chủ lực" : "brioclass.com · Owned Flagship",
          variant: "obsidian" as const,
        },
        {
          id: "bespoke" as StackCardId,
          title: isVi ? "Phần mềm may đo" : "Bespoke Software",
          sub: isVi ? "Web · Mobile · Vận hành AI" : "Web · Mobile · AI Operations",
          variant: "violet" as const,
        },
        {
          id: "saas" as StackCardId,
          title: isVi ? "Hệ sản phẩm SaaS mới" : "Upcoming SaaS Products",
          sub: isVi ? "HDNodes Lab · Hệ sinh thái riêng" : "HDNodes Lab · Next-gen nodes",
          variant: "white" as const,
        },
      ],
      eyebrow: isVi ? "01 · Kiến trúc chuẩn hóa" : "01 · Architecture Reuse",
      title: isVi ? "Tư duy từ sản phẩm thật" : "Engineered by product builders",
      desc: isVi
        ? "Nền tảng kiến trúc chuẩn hóa giúp triển khai nhanh hơn."
        : "Battle-tested foundations from Brio Class accelerate delivery without cutting architectural corners.",
      metricLabel: isVi
        ? "tốc độ triển khai từ kiến trúc đến vận hành thực tế"
        : "faster delivery from architecture to production release",
    },
    row2: {
      eyebrow: isVi ? "02 · Trực tiếp cùng Founder" : "02 · Direct Founder Sprints",
      title: isVi ? "May đo sát thực tế" : "Tailored, zero bloat",
      desc: isVi
        ? "Trực tiếp cùng founder thiết kế và bàn giao mỗi tuần."
        : "Work directly with our founders with shippable demos delivered every sprint.",
      metricLabel: isVi
        ? "minh bạch mã nguồn & tiến độ"
        : "transparent code & weekly sprints",
      sprintLabel: isVi ? "Tiến độ Sprint" : "Sprint milestones",
      releasesTitle: isVi ? "Bản phát hành gần đây" : "Recent releases",
      releasesSub: isVi ? "Nhật ký bàn giao hàng tuần" : "Weekly production drops",
    },
    row3: {
      eyebrow: isVi ? "03 · Chịu tải & Bảo mật" : "03 · Production Resilience",
      reliabilityTitle: isVi ? "Độ ổn định hệ thống" : "System Reliability",
      reliabilitySub: isVi ? "Hạ tầng sẵn sàng mở rộng" : "Production uptime & health",
      reliabilityChecked: isVi ? "Đã kiểm tra" : "Verified OK",
      title: isVi ? "Vận hành bền bỉ" : "Built to scale",
      desc: isVi
        ? "Kiến trúc bảo mật, ổn định và dễ mở rộng dài hạn."
        : "Type-safe codebases, automated pipelines, and resilient performance under real production load.",
      metricLabel: isVi
        ? "tối ưu chi phí & vận hành"
        : "lower operational overhead",
      cta: isVi ? "Trao đổi bài toán may đo" : "Discuss a bespoke build",
    },
  };

  return (
    <section
      id="bespoke"
      aria-labelledby="craft-heading"
      className="relative bg-white py-20 sm:py-28 border-t border-[#15171c]/[0.05]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-[660px] text-center flex flex-col items-center">
          <SectionPill>{copy.pill}</SectionPill>
          <div id="craft-heading" className="mt-4">
            <BlurRevealHeading
              lines={copy.heading}
              className="text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.07]"
            />
          </div>
          <TypewriterLead
            text={copy.lead}
            className="mt-4 max-w-[520px] text-center"
          />
        </div>

        {/* 3 Alternating 2-Column Split Rows */}
        <div className="mt-14 sm:mt-20 space-y-16 sm:space-y-24">
          {/* ROW 1: Visual Left (lg:col-span-6), Copy + Metric Right (lg:col-span-6) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="hdn-obsidian-frame rounded-[30px] p-5 sm:p-8">
                {/* Top Metadata Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12.5px] font-semibold tracking-[-0.01em] text-white/75">
                    <span className="w-2 h-2 rounded-full bg-[#ffc10f] shadow-[0_0_8px_rgba(255,193,15,0.65)] shrink-0" />
                    <span>{copy.row1.meta}</span>
                  </span>
                </div>

                {/* 3 Stacked Tactile Rounded Cards — Zero Truncation */}
                <div className="space-y-3" role="group" aria-label="HDNodes engineering tracks">
                  {copy.row1.cards.map((card) => {
                    const selected = activeStack === card.id;
                    const baseStyle =
                      card.variant === "obsidian"
                        ? "bg-gradient-to-b from-[#302e3e] to-[#1c1b25] text-white border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_24px_-10px_rgba(0,0,0,0.5)]"
                        : card.variant === "violet"
                        ? "hdn-cushion-violet text-white"
                        : "hdn-widget-float bg-white text-[#15171c]";

                    const circleBtnStyle =
                      card.variant === "obsidian"
                        ? "bg-white/14 text-white group-hover:bg-white/24"
                        : card.variant === "violet"
                        ? "bg-white text-[#5c2e92] shadow-[0_4px_10px_rgba(29,12,62,0.28)]"
                        : "bg-[#15171c] text-white";

                    const subTextStyle =
                      card.variant === "white" ? "text-[#5f6571]" : "text-white/75";

                    return (
                      <button
                        key={card.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveStack(card.id)}
                        className={`group w-full rounded-[20px] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 text-left transition-all duration-200 cursor-pointer ${baseStyle} ${
                          selected
                            ? "ring-2 ring-[#a374ea]/70 -translate-y-[1px]"
                            : "opacity-95 hover:opacity-100 hover:-translate-y-[1px]"
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block text-[15px] sm:text-[16px] font-bold tracking-[-0.02em] leading-snug">
                            {card.title}
                          </span>
                          <span className={`block mt-0.5 text-[12px] font-medium leading-snug ${subTextStyle}`}>
                            {card.sub}
                          </span>
                        </span>
                        <span
                          className={`w-9 h-9 rounded-full shrink-0 inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 ${circleBtnStyle}`}
                        >
                          <ArrowRight className="w-4 h-4 stroke-[2.3]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#5c2e92] tracking-[-0.01em]">
                <Layers className="w-4 h-4 stroke-[2.2]" />
                <span>{copy.row1.eyebrow}</span>
              </div>
              <h3 className="mt-2.5 text-[28px] sm:text-[34px] font-bold tracking-[-0.035em] leading-[1.12] text-[#15171c]">
                {copy.row1.title}
              </h3>
              <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-[#464b56] font-medium max-w-[460px]">
                {copy.row1.desc}
              </p>

              {/* Hairlined Bottom Metric Block + Benchmark Anchor */}
              <div className="mt-7 border-y border-[#15171c]/[0.07] py-5">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <AnimatedCounter
                    value={2.5}
                    decimals={1}
                    suffix="×"
                    className="text-[#5c2e92] text-[44px] sm:text-[52px] font-bold leading-none tracking-[-0.04em]"
                  />
                  <span className="text-[14px] sm:text-[15px] font-semibold text-[#464b56]">
                    {copy.row1.metricLabel}
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-medium text-[#5f6571]">
                  {copy.benchmark}
                </p>
              </div>
            </div>
          </div>

          {/* ROW 2: Copy + Metric Left (lg:col-span-6), Visual Right (lg:col-span-6) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#5c2e92] tracking-[-0.01em]">
                <Sparkles className="w-4 h-4 stroke-[2.2]" />
                <span>{copy.row2.eyebrow}</span>
              </div>
              <h3 className="mt-2.5 text-[28px] sm:text-[34px] font-bold tracking-[-0.035em] leading-[1.12] text-[#15171c]">
                {copy.row2.title}
              </h3>
              <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-[#464b56] font-medium max-w-[460px]">
                {copy.row2.desc}
              </p>

              {/* Hairlined Bottom Metric Block + Benchmark Anchor */}
              <div className="mt-7 border-y border-[#15171c]/[0.07] py-5">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <AnimatedCounter
                    value={100}
                    suffix="%"
                    className="text-[#5c2e92] text-[44px] sm:text-[52px] font-bold leading-none tracking-[-0.04em]"
                  />
                  <span className="text-[14px] sm:text-[15px] font-semibold text-[#464b56]">
                    {copy.row2.metricLabel}
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-medium text-[#5f6571]">
                  {copy.benchmark}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="hdn-cushion-violet hdn-grid-overlay rounded-[30px] p-5 sm:p-8">
                {/* Dark Obsidian Segmented Sprint Pill */}
                <div className="rounded-[18px] bg-gradient-to-b from-[#252430] to-[#14131a] p-4 border border-white/15 shadow-[0_14px_28px_-10px_rgba(19,19,24,0.5)]">
                  <div className="flex items-center justify-between gap-2 text-white">
                    <span className="text-[13px] font-bold tracking-[-0.015em]">
                      {copy.row2.sprintLabel} {sprintStep}/4
                    </span>
                    <span className="text-[11px] font-semibold text-[#d9c4ff] tabular-nums">
                      {sprintStep * 25}%
                    </span>
                  </div>
                  <div
                    className="mt-3 grid grid-cols-4 gap-2"
                    role="group"
                    aria-label="Sprint progress segments"
                  >
                    {[1, 2, 3, 4].map((step) => {
                      const filled = step <= sprintStep;
                      return (
                        <button
                          key={step}
                          type="button"
                          aria-label={`Sprint ${step}`}
                          aria-pressed={sprintStep === step}
                          onClick={() => setSprintStep(step)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            filled
                              ? "bg-gradient-to-r from-[#b58df5] via-[#8f5ad8] to-[#743ebc] shadow-[0_0_10px_rgba(167,123,240,0.65)]"
                              : "bg-white/14 hover:bg-white/25"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Crisp .hdn-widget-float "Recent releases" Card — Zero Truncation */}
                <div className="mt-4 hdn-widget-float rounded-[22px] p-4 sm:p-5 bg-white text-[#15171c]">
                  <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#15171c]/[0.06]">
                    <div>
                      <h4 className="text-[15.5px] font-bold tracking-[-0.02em] text-[#15171c]">
                        {copy.row2.releasesTitle}
                      </h4>
                      <p className="text-[11.5px] font-medium text-[#5f6571]">
                        {copy.row2.releasesSub}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Cycle recent releases"
                      onClick={() =>
                        setActiveReleaseIdx((prev) => (prev + 1) % RELEASE_ITEMS.length)
                      }
                      className="w-9 h-9 rounded-full shrink-0 inline-flex items-center justify-center bg-gradient-to-br from-[#a77bf0] via-[#7640be] to-[#5c2e92] text-white shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.55),0_6px_14px_-3px_rgba(92,46,146,0.48)] hover:scale-[1.04] active:scale-[0.97] transition-transform cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4 stroke-[2.3]" />
                    </button>
                  </div>

                  <div className="mt-3 space-y-2">
                    {RELEASE_ITEMS.map((rel, idx) => {
                      const active = idx === activeReleaseIdx;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setActiveReleaseIdx(idx)}
                          className={`w-full flex items-center justify-between gap-2.5 px-2.5 sm:px-3 py-2 rounded-[12px] text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-[#f4effc] ring-1 ring-[#5c2e92]/20"
                              : "bg-[#faf9fc] hover:bg-[#f4f2f9]"
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="px-2 py-0.5 rounded-md bg-[#15171c] text-white text-[11px] font-bold tabular-nums shrink-0">
                              {rel.version}
                            </span>
                            <span className="text-[12.5px] sm:text-[13px] font-semibold text-[#15171c] leading-snug">
                              {isVi ? rel.vi : rel.en}
                            </span>
                          </span>
                          <span className="text-[11px] font-semibold text-[#5c2e92] shrink-0">
                            {rel.meta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Visual Left (lg:col-span-6), Copy + Metric Right (lg:col-span-6) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="hdn-obsidian-frame rounded-[30px] p-5 sm:p-8">
                {/* Crisp White Reliability Card (frame_026) */}
                <div className="hdn-widget-float rounded-[22px] p-4 sm:p-6 bg-white text-[#15171c]">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[15.5px] font-bold tracking-[-0.02em] text-[#15171c] block">
                        {copy.row3.reliabilityTitle}
                      </span>
                      <span className="text-[12px] font-medium text-[#5f6571] block">
                        {reliabilityPing
                          ? copy.row3.reliabilityChecked
                          : copy.row3.reliabilitySub}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-[#15171c] tabular-nums">
                        99.9%
                      </span>
                      <button
                        type="button"
                        aria-label="Verify system reliability"
                        onClick={() => setReliabilityPing((v) => !v)}
                        className="w-9 h-9 rounded-full bg-[#15171c] text-white shrink-0 inline-flex items-center justify-center shadow-[0_4px_10px_rgba(21,23,28,0.25)] hover:bg-[#5c2e92] transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4 stroke-[2.3]" />
                      </button>
                    </div>
                  </div>

                  {/* Chunky 3D Glossy Violet Pill Meter inside Recessed #efeef4 Track */}
                  <div
                    className="mt-4 h-9 rounded-full bg-[#efeef4] p-1.5 shadow-[inset_0_2px_4px_rgba(21,23,28,0.08)] flex items-center"
                    role="progressbar"
                    aria-valuenow={99.9}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="System reliability 99.9%"
                  >
                    <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#a77bf0] via-[#7a44c2] to-[#5c2e92] shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.58),inset_0_-2px_4px_rgba(29,12,62,0.36),0_4px_12px_rgba(92,46,146,0.38)] flex items-center justify-end pr-2.5">
                      <span className="w-2 h-2 rounded-full bg-white/90 shadow-[0_0_6px_#ffffff]" />
                    </div>
                  </div>

                  {/* 3 Clean Deploy Rows — Zero Truncation */}
                  <div className="mt-4 pt-3.5 border-t border-[#15171c]/[0.06] space-y-2">
                    {DEPLOY_ROWS.map((row) => (
                      <div
                        key={row.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[10px] bg-[#faf9fc]"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-[#eafaf1] text-[#177e4b] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[2.7]" />
                          </span>
                          <span className="text-[12.5px] sm:text-[13px] font-semibold text-[#15171c] leading-snug">
                            {isVi ? row.vi : row.en}
                          </span>
                        </span>
                        <span className="text-[11.5px] font-bold tabular-nums text-[#5c2e92] bg-[#f2ecfa] px-2 py-0.5 rounded-md shrink-0">
                          {row.stat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#5c2e92] tracking-[-0.01em]">
                <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
                <span>{copy.row3.eyebrow}</span>
              </div>
              <h3 className="mt-2.5 text-[28px] sm:text-[34px] font-bold tracking-[-0.035em] leading-[1.12] text-[#15171c]">
                {copy.row3.title}
              </h3>
              <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-[#464b56] font-medium max-w-[460px]">
                {copy.row3.desc}
              </p>

              {/* Hairlined Bottom Metric Block + Benchmark Anchor */}
              <div className="mt-7 border-y border-[#15171c]/[0.07] py-5">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <AnimatedCounter
                    value={40}
                    suffix="%"
                    className="text-[#5c2e92] text-[44px] sm:text-[52px] font-bold leading-none tracking-[-0.04em]"
                  />
                  <span className="text-[14px] sm:text-[15px] font-semibold text-[#464b56]">
                    {copy.row3.metricLabel}
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-medium text-[#5f6571]">
                  {copy.benchmark}
                </p>
              </div>

              {/* Subtle Trigger to openInquiry("bespoke") */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => openInquiry("bespoke")}
                  className="group inline-flex items-center gap-2.5 text-[14px] font-bold tracking-[-0.015em] text-[#15171c] hover:text-[#5c2e92] transition-colors cursor-pointer"
                >
                  <span>{copy.row3.cta}</span>
                  <span className="w-7 h-7 rounded-full bg-[#f2ecfa] text-[#5c2e92] group-hover:bg-[#5c2e92] group-hover:text-white inline-flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
