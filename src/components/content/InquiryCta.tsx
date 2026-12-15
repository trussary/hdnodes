"use client";

import React from "react";
import { useSite } from "@/context/SiteContext";
import { KeycapButton } from "@/components/ds/Primitives";

/** Opens the existing project inquiry modal (same flow as the home page CTAs). */
export function InquiryCta({
  label,
  size = "md",
  variant = "dark",
}: {
  label: string;
  size?: "sm" | "md";
  variant?: "dark" | "light";
}) {
  const { openInquiry } = useSite();
  return <KeycapButton label={label} size={size} variant={variant} onClick={() => openInquiry("bespoke")} />;
}
