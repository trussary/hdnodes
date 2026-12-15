import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { SiteProvider } from "@/context/SiteContext";
import { SectionPill, KeycapButton } from "@/components/ds/Primitives";
import { CtaFooter } from "@/components/sections/CtaFooter";
import { InquiryModal } from "@/components/sections/InquiryModal";
import { InquiryCta } from "@/components/content/InquiryCta";
import {
  CONTENT_PAGES,
  CONTENT_UI,
  HOME_LABEL,
  contentPage,
  type ContentCta,
  type ContentItem,
  type ContentSlug,
} from "@/lib/pages";
import { contentJsonLd } from "@/lib/page-seo";
import { otherLocale, pageUrl } from "@/lib/site";

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function Cta({ cta }: { cta: ContentCta }) {
  if (cta.kind === "inquiry") return <InquiryCta label={cta.label} />;
  return <KeycapButton label={cta.label} href={cta.href} />;
}

function ItemCard({ item, index }: { item: ContentItem; index?: number }) {
  const inner = (
    <>
      {index !== undefined ? (
        <span
          aria-hidden="true"
          className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f2ecfa] text-[13px] font-bold tabular-nums text-[#5c2e92]"
        >
          {index + 1}
        </span>
      ) : null}
      <span className="flex items-center gap-1 text-[16px] font-bold tracking-[-0.02em] text-[#15171c]">
        <span className="break-words">{item.title}</span>
        {item.href ? (
          <span aria-hidden="true" className="text-[13px] text-[#7a44c2]">
            {isExternal(item.href) || item.href.startsWith("mailto:") ? "↗" : "→"}
          </span>
        ) : null}
      </span>
      <span className="mt-1.5 block text-[14.5px] leading-[1.5] font-medium text-[#464b56]">{item.body}</span>
    </>
  );
  const cls =
    "hdn-card-soft block rounded-[22px] border border-[#15171c]/[0.06] p-5 sm:p-6 transition-shadow duration-300";
  if (!item.href) return <div className={cls}>{inner}</div>;
  const linkCls = `${cls} hover:border-[#5c2e92]/25 hover:shadow-[0_12px_28px_-14px_rgba(92,46,146,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]`;
  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} className={linkCls}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={item.href} className={linkCls}>
      {inner}
    </a>
  );
}

export function ContentPage({ slug, locale }: { slug: ContentSlug; locale: Locale }) {
  const page = contentPage(slug);
  const copy = page.copy[locale];
  const ui = CONTENT_UI[locale];
  const other = otherLocale(locale);
  const jsonLd = contentJsonLd(slug, locale);

  return (
    <SiteProvider initialLocale={locale} lockLocale>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen flex flex-col bg-white text-[#15171c]" data-testid={`content-page-${slug}`}>
        <header className="relative overflow-hidden bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#e2dafb]/75 via-[#f2ecfa]/40 to-white"
          />
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5">
            <div className="flex items-center justify-between gap-3 h-[54px]">
              <Link
                href="/"
                aria-label={ui.homeAria}
                className="inline-flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
              >
                <Image
                  src="/brand/hdnodes-mark.png"
                  alt=""
                  aria-hidden="true"
                  width={34}
                  height={34}
                  className="h-[30px] w-[30px] sm:h-[34px] sm:w-[34px] rounded-[9px] ring-1 ring-[#5c2e92]/15 shadow-[0_2px_8px_rgba(92,46,146,0.22)] object-cover"
                />
                <span className="text-[20px] sm:text-[21.5px] font-extrabold tracking-[-0.04em] text-[#15171c] leading-none">
                  HDNodes
                </span>
              </Link>
              <div className="flex items-center gap-2.5">
                <a
                  href={pageUrl(other, page.path)}
                  hrefLang={other}
                  lang={other}
                  aria-label={ui.langName}
                  className="inline-flex h-9 min-w-[44px] items-center justify-center rounded-full border border-[#5c2e92]/15 bg-white/80 px-3 text-[13px] font-bold text-[#5c2e92] hover:bg-[#f2ecfa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8]"
                >
                  {ui.langLabel}
                </a>
                <InquiryCta label={ui.contactCta} size="sm" />
              </div>
            </div>
            <nav aria-label={ui.navAria} className="mt-2 -mx-4 px-4 overflow-x-auto">
              <ul className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
                {CONTENT_PAGES.map((p) => {
                  const current = p.slug === slug;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={p.path}
                        aria-current={current ? "page" : undefined}
                        className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold tracking-[-0.012em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] ${
                          current ? "bg-[#5c2e92] text-white" : "text-[#15171c]/78 hover:text-[#5c2e92] hover:bg-white/70"
                        }`}
                      >
                        {p.copy[locale].nav}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-10 sm:pb-14">
            <nav aria-label={ui.breadcrumbAria} className="text-[13px] font-medium text-[#5f6571]">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-[#5c2e92]">
                    {HOME_LABEL[locale]}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#15171c] font-semibold">
                  {copy.nav}
                </li>
              </ol>
            </nav>
            <div className="mt-5">
              <SectionPill>{copy.pill}</SectionPill>
            </div>
            <h1 className="mt-4 font-sans text-[38px] sm:text-[56px] lg:text-[64px] font-bold tracking-[-0.04em] leading-[1.08] text-[#15171c] max-w-[900px] break-words">
              {copy.h1}
            </h1>
            <p className="mt-4 text-[16.5px] sm:text-[19px] leading-[1.55] font-medium text-[#464b56] max-w-[720px]">
              {copy.lead}
            </p>
            <div className="mt-7">
              <Cta cta={copy.cta} />
            </div>
            <dl
              aria-label={ui.factsAria}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-[960px]"
            >
              {copy.facts.map((f) => (
                <div key={f.label} className="rounded-[18px] bg-white/85 border border-[#5c2e92]/[0.1] px-4 py-3.5">
                  <dt className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#8a909b]">{f.label}</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#15171c]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <main className="flex-1">
          {copy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="py-8 sm:py-12"
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                <h2
                  id={`${section.id}-heading`}
                  className="font-sans text-[26px] sm:text-[36px] font-bold tracking-[-0.04em] leading-[1.15] text-[#15171c]"
                >
                  {section.heading}
                </h2>
                {section.body ? (
                  <p className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.55] font-medium text-[#464b56] max-w-[720px]">
                    {section.body}
                  </p>
                ) : null}
                {section.items?.length ? (
                  section.ordered ? (
                    <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {section.items.map((item, i) => (
                        <li key={item.title}>
                          <ItemCard item={item} index={i} />
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {section.items.map((item) => (
                        <li key={item.title}>
                          <ItemCard item={item} />
                        </li>
                      ))}
                    </ul>
                  )
                ) : null}
              </div>
            </section>
          ))}
          <CtaFooter />
        </main>
        <InquiryModal />
      </div>
    </SiteProvider>
  );
}
