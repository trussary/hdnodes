"use client";

import React from "react";
import {
  ArrowRight,
  BatteryFull,
  Layers,
  SlidersHorizontal,
  Sparkles,
  Wifi,
  Zap,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import {
  BlurRevealHeading,
  GlossyIcon,
  type GlossyTone,
  SectionPill,
  TypewriterLead,
} from "@/components/ds/Primitives";

interface SatelliteItem {
  id: string;
  tone: GlossyTone;
  vi: string;
  en: string;
  delay: string;
  desktopPos: string;
  icon: React.ReactNode;
}

const SATELLITES: SatelliteItem[] = [
  {
    id: "speed",
    tone: "violet",
    vi: "Tốc độ tức thì",
    en: "Instant performance",
    delay: "0s",
    desktopPos: "lg:top-[56px] lg:left-[16px] xl:left-[56px]",
    icon: <Zap className="w-3.5 h-3.5 stroke-[2.4]" />,
  },
  {
    id: "ds",
    tone: "blue",
    vi: "Chuẩn Design System",
    en: "Unified Design System",
    delay: "1.2s",
    desktopPos: "lg:top-[44px] lg:right-[16px] xl:right-[52px]",
    icon: <Layers className="w-3.5 h-3.5 stroke-[2.3]" />,
  },
  {
    id: "brio",
    tone: "jade",
    vi: "Brio Class Live",
    en: "Brio Class Live",
    delay: "2.4s",
    desktopPos: "lg:bottom-[112px] lg:left-[28px] xl:left-[76px]",
    icon: <Sparkles className="w-3.5 h-3.5 stroke-[2.3]" />,
  },
  {
    id: "bespoke",
    tone: "ruby",
    vi: "May đo linh hoạt",
    en: "Tailored workflows",
    delay: "3.6s",
    desktopPos: "lg:bottom-[94px] lg:right-[24px] xl:right-[68px]",
    icon: <SlidersHorizontal className="w-3.5 h-3.5 stroke-[2.3]" />,
  },
];

const CHART_BARS = [
  { label: "S1", height: "46%", active: false },
  { label: "S2", height: "64%", active: false },
  { label: "S3", height: "81%", active: false },
  { label: "Live", height: "96%", active: true },
];

export function DeviceSatellites() {
  const { locale, openInquiry } = useSite();
  const isVi = locale === "vi";

  const liveSystems = [
    {
      name: "Brio Class Web & Mobile",
      badge: isVi ? "Đang chạy" : "Active",
      dotClass: "bg-[#27a868]",
    },
    {
      name: isVi ? "Cổng vận hành may đo" : "Bespoke Portal",
      badge: isVi ? "Đồng bộ" : "Synced",
      dotClass: "bg-[#7a44c2]",
    },
    {
      name: isVi ? "Luồng xử lý AI" : "AI Worker Queue",
      badge: "99.9%",
      dotClass: "bg-[#f59e0b]",
    },
  ];

  return (
    <section aria-label={isVi ? "Đa nền tảng" : "Cross-platform"} className="py-8 sm:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div
          className="relative rounded-b-[32px] overflow-hidden pt-20 pb-0"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, #faf8fe 28%, #efe9fb 56%, #9b6de0 83%, #6d38ae 100%)",
          }}
        >
          {/* Subtle architectural grid overlay across the lower royal violet wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] hdn-grid-overlay opacity-75"
          />

          {/* Ambient soft specular glow behind centered phone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-[-60px] -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-white/20 blur-3xl"
          />

          {/* Section Header */}
          <div className="relative z-10 max-w-[680px] mx-auto px-4 text-center flex flex-col items-center">
            <SectionPill>{isVi ? "Đa nền tảng" : "Cross-platform"}</SectionPill>

            <BlurRevealHeading
              lines={
                isVi
                  ? ["Mượt mà trên mọi màn hình,", "từ bàn làm việc đến di động"]
                  : ["Seamless across desktop,", "tablet, and pocket"]
              }
              className="mt-5 text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.08]"
            />

            <TypewriterLead
              text={
                isVi
                  ? "Giao diện đồng nhất, mượt mà trên Web, Tablet và di động."
                  : "One unified Design System across web workspaces, tablets, and mobile devices."
              }
              className="mt-4 max-w-[520px] mx-auto"
            />
          </div>

          {/* Showcase Stage: Satellites + Centered Mobile Mockup */}
          <div className="relative z-10 max-w-[1060px] mx-auto mt-10 sm:mt-14 px-3 sm:px-6">
            {/* 4 Floating White Satellite Pills (2x2 clean grid on mobile/tablet, flanking absolute on lg+) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 max-w-[520px] mx-auto mb-8 lg:mb-0 lg:max-w-none lg:block">
              {SATELLITES.map((item) => (
                <div
                  key={item.id}
                  style={{ animationDelay: item.delay }}
                  className={`hdn-widget-float hdn-float-slow rounded-[16px] sm:rounded-full px-3 py-2.5 sm:px-4 sm:py-2.5 flex items-center gap-2.5 sm:gap-3 min-w-0 lg:w-auto lg:absolute z-20 ${item.desktopPos}`}
                >
                  <GlossyIcon tone={item.tone} size="sm">
                    {item.icon}
                  </GlossyIcon>
                  <span className="text-[12.5px] sm:text-[13.5px] font-semibold tracking-[-0.015em] text-[#15171c] leading-[1.2] break-words">
                    {isVi ? item.vi : item.en}
                  </span>
                </div>
              ))}
            </div>

            {/* Centered iPhone-style Bezel Frame */}
            <div className="max-w-[350px] w-full mx-auto bg-[#15171c] p-[10px] pb-0 rounded-t-[46px] shadow-[0_30px_70px_-15px_rgba(29,12,62,0.48)] border-x border-t border-white/18 relative z-10">
              {/* Subtle top titanium rim glint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />

              {/* Crisp White Screen */}
              <div className="bg-white rounded-t-[37px] px-4 sm:px-5 pt-3.5 pb-6 text-[#15171c] shadow-[inset_0_0_0_1px_rgba(21,23,28,0.06)]">
                {/* Status Bar + Dynamic Island Notch */}
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-bold tracking-tight tabular-nums text-[#15171c] w-10">
                    9:41
                  </span>
                  <div
                    aria-hidden="true"
                    className="w-[92px] h-[23px] rounded-full bg-[#15171c] flex items-center justify-end pr-2.5 shadow-inner"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#242735] ring-1 ring-white/12" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-end gap-1.5 text-[#15171c] w-10"
                  >
                    <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
                    <BatteryFull className="w-4 h-4 stroke-[2.2]" />
                  </div>
                </div>

                {/* App Header: HDNodes Delivery */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-[8px] bg-gradient-to-br from-[#9a6ce4] via-[#6835a6] to-[#3b1d6e] inline-flex items-center justify-center shadow-[0_4px_10px_-2px_rgba(92,46,146,0.4)]"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                        <path
                          d="M7.5 7.5V16.5M16.5 7.5V16.5M7.5 12H12L16.5 7.5M12 12L16.5 16.5"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="16.5" cy="7.5" r="2.2" fill="#FFC10F" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-[13.5px] font-bold tracking-[-0.02em] text-[#15171c] leading-tight">
                        {isVi ? "HDNodes Vận hành" : "HDNodes Delivery"}
                      </div>
                      <div className="text-[11px] font-medium text-[#5f6571] leading-tight">
                        {isVi ? "Đồng bộ đa thiết bị" : "Multi-device sync"}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f2ecfa] text-[#5c2e92] text-[10.5px] font-bold tabular-nums">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#27a868]" />
                    2.5×
                  </span>
                </div>

                {/* 4-Column 3D Glossy Violet Pill Bar Chart (S1, S2, S3, Live) */}
                <div className="mt-3.5 rounded-[20px] bg-[#f7f5fc] border border-[#5c2e92]/[0.08] p-3.5">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11.5px] font-semibold text-[#5f6571]">
                      {isVi ? "Tiến độ Sprint" : "Sprint Velocity"}
                    </span>
                    <span className="text-[12px] font-bold text-[#5c2e92] tabular-nums">
                      +148%
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2.5 items-end">
                    {CHART_BARS.map((bar) => (
                      <div key={bar.label} className="flex flex-col items-center gap-1.5">
                        <div className="h-[98px] w-full max-w-[42px] rounded-full bg-[#eae4f7] p-[3px] flex items-end shadow-[inset_0_1.5px_3px_rgba(44,34,95,0.09)]">
                          <div
                            className="w-full rounded-full bg-gradient-to-b from-[#b78ff7] via-[#7f49c9] to-[#5c2e92] relative flex items-start justify-center pt-1.5 transition-all duration-500"
                            style={{
                              height: bar.height,
                              boxShadow:
                                "inset 0 2px 3px rgba(255,255,255,0.64), inset 0 -3px 6px rgba(29,12,62,0.36), 0 6px 12px -3px rgba(92,46,146,0.42)",
                            }}
                          >
                            {bar.active && (
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-[#ffc10f] shadow-[0_0_6px_rgba(255,193,15,0.9)]"
                              />
                            )}
                          </div>
                        </div>
                        <span
                          className={`text-[11px] font-bold tabular-nums ${
                            bar.active ? "text-[#5c2e92]" : "text-[#5f6571]"
                          }`}
                        >
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Systems List + Glossy Violet Circular → Button */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12.5px] font-bold tracking-[-0.02em] text-[#15171c]">
                      {isVi ? "Hệ thống đang chạy" : "Live Systems"}
                    </span>
                    <button
                      type="button"
                      onClick={() => openInquiry("bespoke")}
                      aria-label={
                        isVi
                          ? "Khám phá hệ thống vận hành HDNodes"
                          : "Explore HDNodes live systems"
                      }
                      className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-gradient-to-br from-[#a87bf0] via-[#753fbd] to-[#5c2e92] text-white shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.58),0_4px_10px_rgba(92,46,146,0.4)] hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
                    >
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {liveSystems.map((sys) => (
                      <div
                        key={sys.name}
                        className="flex items-center justify-between rounded-[12px] bg-[#f8f7fc] border border-[#15171c]/[0.05] px-3 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${sys.dotClass}`}
                          />
                          <span className="text-[12px] font-semibold text-[#15171c] leading-snug">
                            {sys.name}
                          </span>
                        </div>
                        <span className="text-[10.5px] font-semibold text-[#5c2e92] bg-[#f2ecfa] px-2 py-0.5 rounded-full shrink-0 tabular-nums">
                          {sys.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
