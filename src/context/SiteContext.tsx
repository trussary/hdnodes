"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { resolveLocaleFromHost, type Locale } from "@/lib/locale";

export type { Locale };
export type InquiryTopic = "bespoke" | "product" | "brio";

interface SiteContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  heroFocus: "all" | "bespoke";
  setHeroFocus: (next: "all" | "bespoke") => void;
  inquiryOpen: boolean;
  inquiryTopic: InquiryTopic;
  openInquiry: (topic?: InquiryTopic) => void;
  closeInquiry: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({
  children,
  initialLocale = "vi",
  lockLocale = false,
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
  /** Content pages: the host decides the language; ignore ?lang and the saved choice. */
  lockLocale?: boolean;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [heroFocus, setHeroFocus] = useState<"all" | "bespoke">("all");
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState<InquiryTopic>("bespoke");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (lockLocale) {
      document.documentElement.lang = initialLocale;
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "vi" || queryLang === "en") {
      setLocaleState(queryLang);
      window.localStorage?.setItem?.("hdnodes-locale", queryLang);
      document.documentElement.lang = queryLang;
      return;
    }
    const saved = window.localStorage?.getItem?.("hdnodes-locale");
    if (saved === "vi" || saved === "en") {
      setLocaleState(saved);
      document.documentElement.lang = saved;
      return;
    }
    const hostname = window.location.hostname.toLowerCase();
    if (
      hostname === "hdnodes.com" ||
      hostname.endsWith(".hdnodes.com") ||
      hostname === "hdnodes.vn" ||
      hostname.endsWith(".hdnodes.vn")
    ) {
      const hostLocale = resolveLocaleFromHost(hostname);
      setLocaleState(hostLocale);
      document.documentElement.lang = hostLocale;
      return;
    }
    document.documentElement.lang = initialLocale;
  }, [initialLocale, lockLocale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage?.setItem?.("hdnodes-locale", next);
      document.documentElement.lang = next;
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "vi" ? "en" : "vi");
  }, [locale, setLocale]);

  const openInquiry = useCallback((topic: InquiryTopic = "bespoke") => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiryOpen(false);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        heroFocus,
        setHeroFocus,
        inquiryOpen,
        inquiryTopic,
        openInquiry,
        closeInquiry,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return ctx;
}
