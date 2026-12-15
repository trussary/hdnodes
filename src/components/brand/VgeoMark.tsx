import React from "react";

// VGEO "Swiss Slash V + Gold Dot" mark, copied (not imported) from the VGEO repo's
// src/components/brand/mark.ts. Flat 2D geometry on a 64×64 grid; colors map onto the HDNodes palette
// (obsidian #15171c, Brio Royal Violet #5c2e92, Brio Gold #ffc10f), which VGEO shares.
const PATHS = [
  { d: "M4 11 L18.4 11 L39.2 47.4 L36 53 L28 53 Z", light: "#15171C", dark: "#FFFFFF" },
  { d: "M45.6 11 L60 11 L44.4 38.3 L37.2 38.3 L33.6 32 Z", light: "#5C2E92", dark: "#A779E9" },
  {
    d: "M45.3 45.8 A3.6 3.6 0 1 1 45.3 53 A3.6 3.6 0 1 1 45.3 45.8 Z",
    light: "#FFC10F",
    dark: "#FFC10F",
  },
] as const;

export function VgeoMark({
  className = "w-5 h-5",
  tone = "light",
  title,
}: {
  className?: string;
  tone?: "light" | "dark";
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      data-testid="vgeo-mark"
    >
      {PATHS.map((p) => (
        <path key={p.d} d={p.d} fill={tone === "dark" ? p.dark : p.light} />
      ))}
    </svg>
  );
}
