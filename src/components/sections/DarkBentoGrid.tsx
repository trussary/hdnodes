"use client";

import React from "react";
import Image from "next/image";
import { Blocks, Globe, ShieldCheck, Sparkles } from "lucide-react";
import { useSite, type Locale } from "@/context/SiteContext";
import {
  AnimatedCounter,
  BlurRevealHeading,
  GlossyIcon,
  SectionPill,
  TypewriterLead,
} from "@/components/ds/Primitives";

interface BentoCopy {
  pill: string;
  heading: [string, string];
  lead: string;
  photoAlt: string;
  photoBadge: string;
  webTitle: string;
  webDesc: string;
  stat1Label: string;
  stat2Label: string;
  aiTitle: string;
  aiDesc: string;
  secTitle: string;
  secDesc: string;
  archTitle: string;
  archDesc: string;
  archTags: [string, string, string];
  stat3Label: string;
}

const COPY: Record<Locale, BentoCopy> = {
  vi: {
    pill: "Năng lực toàn diện",
    heading: ["Mọi mảnh ghép kỹ thuật", "trong một đội ngũ"],
    lead: "Từ kiến trúc hệ thống, AI đến giao diện chuẩn sản phẩm.",
    photoAlt: "Thiết bị di động hiển thị hệ thống giao diện sản phẩm HDNodes",
    photoBadge: "HDNodes Craft · Product & Bespoke",
    webTitle: "Web & SaaS chuẩn mực",
    webDesc: "Tốc độ tức thì, giao diện sắc nét mọi thiết bị.",
    stat1Label: "nhanh hơn khi ra mắt sản phẩm",
    stat2Label: "giảm thao tác thủ công",
    aiTitle: "AI có kiểm soát",
    aiDesc: "Chuẩn xác, minh bạch theo kỷ luật sản phẩm từ Brio Class.",
    secTitle: "Bảo mật & Dữ liệu riêng",
    secDesc: "Toàn quyền sở hữu mã nguồn, dữ liệu và hạ tầng riêng.",
    archTitle: "Kiến trúc may đo linh hoạt",
    archDesc: "Thiết kế khớp quy trình thực tế, sẵn sàng mở rộng dài hạn.",
    archTags: ["Web & Mobile", "API Core", "Cloud & Ops"],
    stat3Label: "đồng bộ vận hành",
  },
  en: {
    pill: "Full-stack studio",
    heading: ["Every engineering layer", "under one roof"],
    lead: "Product architecture, controlled AI, and tactile interfaces built by one team.",
    photoAlt: "Smartphone displaying HDNodes product design system cards",
    photoBadge: "HDNodes Craft · Product & Bespoke",
    webTitle: "Modern Web & SaaS",
    webDesc: "Fast, resilient web platforms crafted with product-grade polish.",
    stat1Label: "faster time to launch",
    stat2Label: "less manual admin",
    aiTitle: "Controlled AI Workflows",
    aiDesc: "Reliable, auditable AI shaped by real Brio Class production discipline.",
    secTitle: "Security & Data Ownership",
    secDesc: "Full source code, database, and private cloud ownership from day one.",
    archTitle: "Tailor-made Enterprise Systems",
    archDesc: "Architected around your exact operations and built to scale cleanly.",
    archTags: ["Web & Mobile", "API Core", "Cloud & Ops"],
    stat3Label: "clearer operational sync",
  },
};

const WHITE_CARD_BASE =
  "bg-white text-[#15171c] rounded-[26px] p-7 flex flex-col justify-between min-h-[245px] shadow-[0_20px_44px_-16px_rgba(0,0,0,0.48),inset_0_1px_0_#ffffff] transition-transform duration-300 ease-out hover:-translate-y-0.5";

const STAT_CARD_BASE =
  "hdn-cushion-violet hdn-grid-overlay rounded-[26px] p-7 flex flex-col items-center justify-center text-center min-h-[245px] relative overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-0.5";

export function DarkBentoGrid() {
  const { locale } = useSite();
  const t = COPY[locale];

  return (
    <section
      data-section="dark-bento"
      aria-label={t.pill}
      className="hdn-dark-section relative overflow-hidden py-24 sm:py-32 text-white border-y border-white/[0.06]"
    >
      {/* Subtle architectural dark grid & top violet ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hdn-grid-overlay-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_58%_50%_at_50%_0%,rgba(134,85,200,0.18),transparent_72%)]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center max-w-[660px] mx-auto mb-14 sm:mb-16">
          <SectionPill dark>{t.pill}</SectionPill>
          <BlurRevealHeading
            dark
            lines={t.heading}
            className="mt-5 text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.08]"
          />
          <TypewriterLead
            dark
            text={t.lead}
            className="mt-4 max-w-[520px] mx-auto"
          />
        </div>

        {/* Asymmetric 4-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:grid-flow-dense gap-4 max-w-[1200px] mx-auto">
          {/* (1) Tall Studio Photo Card (Col 1–2, Row 1–2) */}
          <article className="md:col-span-2 lg:col-span-2 lg:row-span-2 rounded-[26px] overflow-hidden relative min-h-[380px] sm:min-h-[440px] lg:min-h-[520px] group bg-[#181720] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]">
            <Image
              src="/images/bento-phone.jpg"
              alt={t.photoAlt}
              width={864}
              height={1152}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 592px"
              className="absolute inset-0 object-cover object-center w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c13]/85 via-[#0d0c13]/18 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/14"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-[#15141d]/76 backdrop-blur-md border border-white/18 px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.38)]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#ffc10f] shadow-[0_0_8px_rgba(255,193,15,0.85)] shrink-0"
                />
                <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-white/95">
                  {t.photoBadge}
                </span>
              </span>
            </div>
          </article>

          {/* (2) Top-Mid White Card (Col 3, Row 1) */}
          <article className={WHITE_CARD_BASE}>
            <div>
              <GlossyIcon tone="blue" size="lg">
                <Globe className="w-5 h-5 stroke-[2.2]" />
              </GlossyIcon>
            </div>
            <div className="mt-8">
              <h3 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.03em] leading-[1.2] text-[#15171c]">
                {t.webTitle}
              </h3>
              <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.48] font-medium text-[#5f6571]">
                {t.webDesc}
              </p>
            </div>
          </article>

          {/* (3) Top-Right Glossy Violet Cushion Stat Card (Col 4, Row 1) */}
          <article className={STAT_CARD_BASE}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.13] to-transparent"
            />
            <AnimatedCounter
              value={3}
              suffix="×"
              className="relative z-10 text-[56px] sm:text-[64px] font-bold tracking-[-0.045em] leading-none text-white drop-shadow-[0_4px_14px_rgba(29,11,64,0.38)]"
            />
            <p className="relative z-10 mt-3 text-[13.5px] sm:text-[14px] font-semibold leading-[1.35] text-white/92 max-w-[185px]">
              {t.stat1Label}
            </p>
          </article>

          {/* (4) Mid-Mid Glossy Violet Cushion Stat Card (Col 3, Row 2) */}
          <article className={STAT_CARD_BASE}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.13] to-transparent"
            />
            <AnimatedCounter
              value={40}
              suffix="%"
              className="relative z-10 text-[56px] sm:text-[64px] font-bold tracking-[-0.045em] leading-none text-white drop-shadow-[0_4px_14px_rgba(29,11,64,0.38)]"
            />
            <p className="relative z-10 mt-3 text-[13.5px] sm:text-[14px] font-semibold leading-[1.35] text-white/92 max-w-[185px]">
              {t.stat2Label}
            </p>
          </article>

          {/* (5) Mid-Right White Card (Col 4, Row 2) */}
          <article className={WHITE_CARD_BASE}>
            <div>
              <GlossyIcon tone="ruby" size="lg">
                <Sparkles className="w-5 h-5 stroke-[2.2]" />
              </GlossyIcon>
            </div>
            <div className="mt-8">
              <h3 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.03em] leading-[1.2] text-[#15171c]">
                {t.aiTitle}
              </h3>
              <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.48] font-medium text-[#5f6571]">
                {t.aiDesc}
              </p>
            </div>
          </article>

          {/* (6) Bottom-Left White Card (Col 1, Row 3) */}
          <article className={WHITE_CARD_BASE}>
            <div>
              <GlossyIcon tone="jade" size="lg">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </GlossyIcon>
            </div>
            <div className="mt-8">
              <h3 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.03em] leading-[1.2] text-[#15171c]">
                {t.secTitle}
              </h3>
              <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.48] font-medium text-[#5f6571]">
                {t.secDesc}
              </p>
            </div>
          </article>

          {/* (7) Bottom-Mid Wide White Card (Col 2–3, Row 3) */}
          <article className={`${WHITE_CARD_BASE} md:col-span-2 lg:col-span-2 sm:p-8`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <GlossyIcon tone="gold" size="lg">
                <Blocks className="w-5 h-5 stroke-[2.2]" />
              </GlossyIcon>
              <div className="flex flex-wrap items-center gap-1.5">
                {t.archTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[11.5px] font-semibold tracking-[-0.01em] bg-[#f5f3fa] text-[#464b56] border border-[#5c2e92]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-[19px] sm:text-[21px] font-bold tracking-[-0.03em] leading-[1.2] text-[#15171c]">
                {t.archTitle}
              </h3>
              <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.48] font-medium text-[#5f6571] max-w-[460px]">
                {t.archDesc}
              </p>
            </div>
          </article>

          {/* (8) Bottom-Right Glossy Violet Cushion Stat Card (Col 4, Row 3) */}
          <article className={STAT_CARD_BASE}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.13] to-transparent"
            />
            <AnimatedCounter
              value={5}
              suffix="×"
              className="relative z-10 text-[56px] sm:text-[64px] font-bold tracking-[-0.045em] leading-none text-white drop-shadow-[0_4px_14px_rgba(29,11,64,0.38)]"
            />
            <p className="relative z-10 mt-3 text-[13.5px] sm:text-[14px] font-semibold leading-[1.35] text-white/92 max-w-[185px]">
              {t.stat3Label}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
