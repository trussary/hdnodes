"use client";

import React, { useState } from "react";
import { CheckCircle2, Globe, Sparkles } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import {
  BlurRevealHeading,
  KeycapButton,
  SectionPill,
  TypewriterLead,
} from "@/components/ds/Primitives";

type StepId = "01" | "02" | "03";

interface ProcessStep {
  num: StepId;
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
  previewTitleVi: string;
  previewTitleEn: string;
  previewTagVi: string;
  previewTagEn: string;
  milestoneVi: string;
  milestoneEn: string;
  progress: string;
}

const STEPS: ProcessStep[] = [
  {
    num: "01",
    titleVi: "Chốt bài toán & kiến trúc cốt lõi",
    titleEn: "Scope & core architecture",
    bodyVi: "Thống nhất mục tiêu, luồng nghiệp vụ và kiến trúc ngay tuần đầu.",
    bodyEn: "Align goals, workflows, and core system architecture in week one.",
    previewTitleVi: "Kiến trúc & Luồng cốt lõi",
    previewTitleEn: "Architecture & Core Flows",
    previewTagVi: "Tuần 1 · Khảo sát & Chốt",
    previewTagEn: "Week 1 · Blueprint",
    milestoneVi: "Sơ đồ dữ liệu & khung giao diện",
    milestoneEn: "System Schema & Interface Plan",
    progress: "34%",
  },
  {
    num: "02",
    titleVi: "Thiết kế & lập trình theo tuần",
    titleEn: "Weekly design & engineering sprints",
    bodyVi: "Giao diện tinh gọn, bàn giao bản chạy thử mỗi tuần.",
    bodyEn: "Clean interfaces and working software demos delivered every week.",
    previewTitleVi: "Thiết kế & Bản chạy hàng tuần",
    previewTitleEn: "Weekly Builds & Live Demos",
    previewTagVi: "Bản chạy thử · Hàng tuần",
    previewTagEn: "Live Demo · Weekly",
    milestoneVi: "Bản chạy thực tế mỗi thứ Sáu",
    milestoneEn: "Working Software Demo Every Friday",
    progress: "72%",
  },
  {
    num: "03",
    titleVi: "Triển khai thực tế & đồng hành mở rộng",
    titleEn: "Production launch & scale",
    bodyVi: "Bàn giao mã nguồn sạch, giám sát vận hành và mở rộng.",
    bodyEn: "Launch clean code with full ownership, monitoring, and continuous scale.",
    previewTitleVi: "Vận hành thực tế & Mở rộng",
    previewTitleEn: "Production Launch & Scale",
    previewTagVi: "Vận hành · 99.9% ổn định",
    previewTagEn: "Live · 99.9% Uptime",
    milestoneVi: "100% mã nguồn & hạ tầng sẵn sàng",
    milestoneEn: "Full Code Ownership & Cloud Scale",
    progress: "100%",
  },
];

function FounderCrestDN() {
  return (
    <svg
      viewBox="0 0 72 72"
      className="w-[68px] h-[68px] shrink-0 drop-shadow-[0_12px_22px_rgba(92,46,146,0.3)]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crest-dn-bg" x1="6" y1="4" x2="66" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A577EE" />
          <stop offset="52%" stopColor="#6C37AB" />
          <stop offset="100%" stopColor="#351A66" />
        </linearGradient>
        <linearGradient id="crest-dn-rim" x1="8" y1="4" x2="60" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#1B0C3A" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="crest-dn-gold" x1="50" y1="12" x2="60" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE48A" />
          <stop offset="100%" stopColor="#FFC10F" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="68" height="68" rx="19" fill="url(#crest-dn-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="66.5"
        height="66.5"
        rx="18.25"
        stroke="url(#crest-dn-rim)"
        strokeWidth="1.5"
      />
      {/* Subtle architectural coordinate lines */}
      <path
        d="M14 22H58M14 50H58M22 14V58M50 14V58"
        stroke="#FFFFFF"
        strokeOpacity="0.11"
        strokeWidth="1"
      />
      {/* Geometric constellation frame */}
      <path
        d="M16 17L55 17L55 55"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <circle cx="16" cy="17" r="2.4" fill="#EDE4FC" fillOpacity="0.85" />
      <circle cx="55" cy="17" r="4" fill="url(#crest-dn-gold)" />
      {/* Bespoke geometric monogram DN */}
      <text
        x="35"
        y="44"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="21"
        fontWeight="800"
        letterSpacing="-0.04em"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        DN
      </text>
    </svg>
  );
}

function FounderCrestKP() {
  return (
    <svg
      viewBox="0 0 72 72"
      className="w-[68px] h-[68px] shrink-0 drop-shadow-[0_12px_22px_rgba(92,46,146,0.3)]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crest-kp-bg" x1="6" y1="4" x2="66" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9666E4" />
          <stop offset="50%" stopColor="#5C2E92" />
          <stop offset="100%" stopColor="#2A1754" />
        </linearGradient>
        <linearGradient id="crest-kp-rim" x1="8" y1="4" x2="60" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#1B0C3A" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="crest-kp-gold" x1="50" y1="50" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE48A" />
          <stop offset="100%" stopColor="#FFC10F" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="68" height="68" rx="19" fill="url(#crest-kp-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="66.5"
        height="66.5"
        rx="18.25"
        stroke="url(#crest-kp-rim)"
        strokeWidth="1.5"
      />
      {/* Subtle distributed node lattice */}
      <path
        d="M14 36H58M36 14V58"
        stroke="#FFFFFF"
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      <path
        d="M17 55L17 17L55 55"
        stroke="#FFFFFF"
        strokeOpacity="0.24"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <circle cx="17" cy="17" r="2.4" fill="#EDE4FC" fillOpacity="0.85" />
      <circle cx="55" cy="55" r="4" fill="url(#crest-kp-gold)" />
      {/* Bespoke geometric monogram KP */}
      <text
        x="35.5"
        y="44"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="21"
        fontWeight="800"
        letterSpacing="-0.04em"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        KP
      </text>
    </svg>
  );
}

export function ProcessFounders() {
  const { locale, openInquiry } = useSite();
  const isVi = locale === "vi";
  const [activeStep, setActiveStep] = useState<StepId>("01");

  const currentStep = STEPS.find((s) => s.num === activeStep) ?? STEPS[0];

  const founders = [
    {
      name: "Dave Nguyen",
      monogram: "DN",
      role: isVi
        ? "Co-Founder · Kiến trúc Sản phẩm & Hệ thống"
        : "Co-Founder · Product & Systems Architecture",
      focus: isVi
        ? "Kiến trúc sản phẩm, giao diện chuẩn mực cho Brio Class và dự án riêng."
        : "Architects product strategy and interfaces across Brio Class and bespoke software.",
      domainBadge: "brioclass.com · hdnodes.com",
      pillarTag: isVi ? "Sản phẩm & Kiến trúc" : "Product & Systems",
      crest: <FounderCrestDN />,
    },
    {
      name: "Kelvin Pham",
      monogram: "KP",
      role: isVi
        ? "Co-Founder · Kỹ thuật Lõi & Nền tảng"
        : "Co-Founder · Engineering & Platform Craft",
      focus: isVi
        ? "Xây dựng lõi kỹ thuật, luồng AI và hạ tầng bền bỉ."
        : "Engineers resilient core platforms, AI pipelines, and cloud infrastructure built to scale.",
      domainBadge: "hdnodes.vn · hdnodes.com",
      pillarTag: isVi ? "Nền tảng & Hạ tầng AI" : "Platform & AI Core",
      crest: <FounderCrestKP />,
    },
  ];

  return (
    <section id="founders" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* ============================================================
            7A · 3-Step Interactive Process Accordion
           ============================================================ */}
        <div>
          <div className="max-w-[680px] mx-auto text-center flex flex-col items-center">
            <SectionPill>{isVi ? "Quy trình" : "How we work"}</SectionPill>

            <BlurRevealHeading
              lines={
                isVi
                  ? ["Ba bước rõ ràng,", "không rườm rà"]
                  : ["Three clear steps,", "zero friction"]
              }
              className="mt-5 text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.08]"
            />

            <TypewriterLead
              text={
                isVi
                  ? "Làm việc trực tiếp cùng nhà sáng lập, bàn giao sản phẩm mỗi tuần."
                  : "Direct founder collaboration with production software shipped every single week."
              }
              className="mt-4 max-w-[540px] mx-auto"
            />
          </div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Live Preview Card Surface */}
            <div className="lg:col-span-5 rounded-[26px] p-6 sm:p-8 flex items-center justify-center bg-gradient-to-b from-[#faf9fd] via-[#ede4fb] to-[#6b37ab] border border-[#5c2e92]/10 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] hdn-grid-overlay opacity-70"
              />

              {/* Dynamic Live Workspace Preview Widget */}
              <div
                data-testid="process-live-card"
                className="hdn-widget-float rounded-[22px] p-6 w-full max-w-[330px] relative z-10 transition-all duration-300"
              >
                {/* Top Brand Emblem & Step Pill */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#9a6ce4] via-[#6835a6] to-[#3b1d6e] inline-flex items-center justify-center shadow-[0_6px_14px_-3px_rgba(92,46,146,0.45)]"
                    >
                      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
                        <path
                          d="M7.5 7.5V16.5M16.5 7.5V16.5M7.5 12H12L16.5 7.5M12 12L16.5 16.5"
                          stroke="#FFFFFF"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="16.5" cy="7.5" r="2.3" fill="#FFC10F" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-[12.5px] font-bold tracking-[-0.02em] text-[#15171c]">
                        HDNodes Studio
                      </div>
                      <div className="text-[11px] font-medium text-[#5f6571]">
                        {isVi ? currentStep.previewTagVi : currentStep.previewTagEn}
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-[#f2ecfa] text-[#5c2e92] text-[11.5px] font-bold tabular-nums">
                    ({currentStep.num})
                  </span>
                </div>

                {/* Active Phase Deliverable & Progress */}
                <div className="mt-4 rounded-[16px] bg-[#f8f6fc] border border-[#5c2e92]/[0.08] p-3.5">
                  <div className="text-[14px] font-bold tracking-[-0.02em] text-[#15171c]">
                    {isVi ? currentStep.previewTitleVi : currentStep.previewTitleEn}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#464b56]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5c2e92] shrink-0" />
                    <span>{isVi ? currentStep.milestoneVi : currentStep.milestoneEn}</span>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-[#e8e2f5] overflow-hidden p-[1px]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9e70e8] to-[#5c2e92] transition-all duration-500"
                      style={{ width: currentStep.progress }}
                    />
                  </div>
                </div>

                {/* Phase Owner + Collaborator Badges */}
                <div className="mt-4 pt-3.5 border-t border-[#15171c]/[0.07]">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#8a909b]">
                    {isVi ? "Trực tiếp phụ trách" : "Phase Lead"}
                  </div>
                  <div className="mt-0.5 text-[13px] font-bold text-[#15171c]">
                    Dave Nguyen &amp; Kelvin Pham
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center -space-x-1.5">
                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#9e70e8] to-[#5c2e92] text-white text-[10.5px] font-bold inline-flex items-center justify-center ring-2 ring-white">
                        DN
                      </span>
                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6b37ab] to-[#2c225f] text-white text-[10.5px] font-bold inline-flex items-center justify-center ring-2 ring-white">
                        KP
                      </span>
                      <span className="h-7 px-2.5 rounded-full bg-[#f2ecfa] text-[#5c2e92] text-[10.5px] font-bold inline-flex items-center justify-center ring-2 ring-white">
                        +You
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#5c2e92] tabular-nums">
                      {currentStep.progress}
                    </span>
                  </div>
                </div>

                {/* Tactile Keycap Action */}
                <div className="mt-5">
                  <KeycapButton
                    label={isVi ? "Bắt đầu cùng Founders" : "Start with Founders"}
                    size="sm"
                    icon="check"
                    onClick={() => openInquiry("bespoke")}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Right 3 Clickable Accordion Cards */}
            <div className="lg:col-span-7 flex flex-col gap-3.5 justify-between">
              {STEPS.map((step) => {
                const isActive = step.num === activeStep;
                return (
                  <button
                    key={step.num}
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveStep(step.num)}
                    className={`w-full text-left cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] focus-visible:ring-offset-2 ${
                      isActive
                        ? "hdn-cushion-violet hdn-grid-overlay text-white rounded-[22px] p-6 sm:p-7"
                        : "hdn-card-soft rounded-[22px] px-6 py-5 border border-[#5c2e92]/[0.08] hover:border-[#5c2e92]/25 hover:shadow-[0_12px_28px_-14px_rgba(92,46,146,0.16)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`text-[15px] sm:text-[16px] font-bold tabular-nums shrink-0 ${
                            isActive ? "text-white/85" : "text-[#5c2e92]"
                          }`}
                        >
                          ({step.num})
                        </span>
                        <h3
                          className={`text-[17px] sm:text-[20px] font-bold tracking-[-0.03em] leading-[1.25] ${
                            isActive ? "text-white" : "text-[#15171c]"
                          }`}
                        >
                          {isVi ? step.titleVi : step.titleEn}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 font-bold text-[15px] transition-colors ${
                          isActive
                            ? "bg-white/16 border border-white/28 text-white"
                            : "bg-[#f2ecfa] text-[#5c2e92]"
                        }`}
                      >
                        {isActive ? "—" : "+"}
                      </span>
                    </div>

                    {isActive && (
                      <div className="pl-0 sm:pl-[42px]">
                        <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.5] font-medium text-white/90 max-w-[540px]">
                          {isVi ? step.bodyVi : step.bodyEn}
                        </p>

                        <div
                          data-testid="mobile-step-deliverable"
                          className="lg:hidden bg-white/15 border border-white/20 rounded-xl px-3.5 py-2 mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12.5px]"
                        >
                          <span className="font-semibold text-white inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#ffc10f] shrink-0" />
                            <span>
                              {isVi ? step.previewTitleVi : step.previewTitleEn}
                            </span>
                          </span>
                          <span className="text-white/85 font-medium text-[11.5px] tabular-nums">
                            Dave Nguyen &amp; Kelvin Pham · {step.progress}
                          </span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================
            7B · Dedicated Founders Spotlight (Dave Nguyen & Kelvin Pham)
           ============================================================ */}
        <div className="mt-24 sm:mt-32 pt-16 sm:pt-20 border-t border-[#e5e1eb]/80">
          <div className="max-w-[680px] mx-auto text-center flex flex-col items-center">
            <SectionPill>Founders</SectionPill>

            <BlurRevealHeading
              lines={
                isVi
                  ? ["Đồng hành trực tiếp", "cùng hai nhà sáng lập"]
                  : ["Built directly with", "our two co-founders"]
              }
              className="mt-5 text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.08]"
            />

            <TypewriterLead
              text={
                isVi
                  ? "Không qua trung gian, làm việc trực tiếp cùng hai nhà sáng lập."
                  : "Zero middle layers: collaborate directly with the co-founders building your system."
              }
              className="mt-4 max-w-[540px] mx-auto"
            />
            <a
              href="/about"
              className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[#5c2e92] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] rounded-xs"
            >
              {isVi ? "Về HDNodes và hai nhà sáng lập" : "About HDNodes and its founders"}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Two Side-by-Side Signature Founder Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[920px] mx-auto">
            {founders.map((founder) => (
              <article
                key={founder.name}
                className="group relative rounded-[26px] p-7 sm:p-8 hdn-card-soft border border-[#5c2e92]/12 shadow-[0_18px_42px_-18px_rgba(21,23,28,0.1)] hover:border-[#5c2e92]/28 hover:shadow-[0_24px_50px_-18px_rgba(92,46,146,0.2)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Crest + Name & Role Pill */}
                <div>
                  <div className="flex items-start justify-between gap-4">
                    {founder.crest}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f2ecfa] text-[#5c2e92] text-[11.5px] font-semibold">
                      <Sparkles className="w-3 h-3 text-[#d99b07]" />
                      {founder.pillarTag}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[22px] sm:text-[25px] font-bold tracking-[-0.035em] text-[#15171c] leading-tight">
                      {founder.name}
                    </h3>
                    <div className="mt-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#5c2e92]/12 text-[12.5px] font-semibold text-[#464b56] shadow-2xs">
                        {founder.role}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.55] font-medium text-[#464b56]">
                    {founder.focus}
                  </p>
                </div>

                {/* Bottom Domain Badge */}
                <div className="mt-6 pt-4 border-t border-[#15171c]/[0.07] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#5c2e92]">
                    <Globe className="w-3.5 h-3.5 text-[#7a44c2]" />
                    {founder.domainBadge}
                  </span>
                  <span className="text-[11.5px] font-bold tracking-[0.02em] text-[#8a909b]">
                    HDNodes · {founder.monogram}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
