"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

export function useInViewport<T extends HTMLElement>(threshold = 0.05) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(() => {
    // Immediately visible in non-IntersectionObserver test environments (JSDOM)
    if (typeof window !== "undefined" && typeof IntersectionObserver === "undefined") {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (visible) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px 64px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}

/**
 * Reference DS Motion 1: Word-by-word Gaussian blur-to-crisp reveal (frames 006, 029, 057, 075).
 * Tuned in Round 2 for crisp fast-scroll legibility (~320ms settle, 22ms word stagger).
 */
export function BlurRevealHeading({
  lines,
  as: Tag = "h2",
  className = "",
  dark = false,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  dark?: boolean;
}) {
  const { ref, visible } = useInViewport<HTMLHeadingElement>(0.05);
  const reduced = usePrefersReducedMotion();
  const show = visible || reduced;

  let globalWordIdx = 0;

  return (
    <Tag
      ref={ref}
      className={`font-sans font-bold tracking-[-0.04em] ${
        dark ? "text-white" : "text-[#15171c]"
      } ${className}`}
    >
      {lines.map((line, lineIdx) => {
        const words = line.trim().split(/\s+/);
        return (
          <span key={`${lineIdx}-${line}`} className="block">
            {words.map((word, wIdx) => {
              const idx = globalWordIdx++;
              return (
                <React.Fragment key={`${idx}-${word}`}>
                  <span
                    className="inline-block will-change-[transform,opacity,filter]"
                    style={
                      reduced
                        ? undefined
                        : {
                            opacity: show ? 1 : 0.42,
                            filter: show ? "blur(0px)" : "blur(4px)",
                            transform: show ? "translate3d(0,0,0)" : "translate3d(0,5px,0)",
                            transitionProperty: "opacity, filter, transform",
                            transitionDuration: "320ms",
                            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                            transitionDelay: `${idx * 22}ms`,
                          }
                    }
                  >
                    {word}
                  </span>
                  {wIdx < words.length - 1 ? " " : ""}
                </React.Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Reference DS Motion 2: Snappy typewriter lead with thin active caret `|` (frames 009, 017, 043, 077).
 * Single-element inline rendering (0 duplicate innerText, 0.000 CLS) and instant swap on locale switch once revealed.
 */
export function TypewriterLead({
  text,
  className = "",
  dark = false,
  delayMs = 20,
}: {
  text: string;
  className?: string;
  dark?: boolean;
  delayMs?: number;
}) {
  const { ref, visible } = useInViewport<HTMLParagraphElement>(0.05);
  const reduced = usePrefersReducedMotion();
  const isInstant =
    reduced || (typeof window !== "undefined" && typeof IntersectionObserver === "undefined");

  const hasRevealedOnceRef = useRef(isInstant);
  const [charCount, setCharCount] = useState(isInstant ? text.length : 0);
  const [typingActive, setTypingActive] = useState(false);

  useEffect(() => {
    if (isInstant || hasRevealedOnceRef.current) {
      hasRevealedOnceRef.current = true;
      setCharCount(text.length);
      setTypingActive(false);
      return;
    }
    if (!visible) return;

    setCharCount(0);
    setTypingActive(true);

    let frameTimer: ReturnType<typeof setInterval> | null = null;
    let endTimer: ReturnType<typeof setTimeout> | null = null;

    const startTimer = setTimeout(() => {
      let current = 0;
      const step = Math.max(2, Math.ceil(text.length / 14));
      frameTimer = setInterval(() => {
        current = Math.min(text.length, current + step);
        setCharCount(current);
        if (current >= text.length) {
          hasRevealedOnceRef.current = true;
          if (frameTimer) clearInterval(frameTimer);
          endTimer = setTimeout(() => setTypingActive(false), 180);
        }
      }, 14);
    }, delayMs);

    return () => {
      clearTimeout(startTimer);
      if (frameTimer) clearInterval(frameTimer);
      if (endTimer) clearTimeout(endTimer);
    };
  }, [text, visible, isInstant, delayMs]);

  const shownCount = hasRevealedOnceRef.current ? text.length : Math.min(charCount, text.length);

  return (
    <p
      ref={ref}
      aria-label={text}
      className={`font-sans text-[15px] sm:text-[16px] leading-[1.55] font-medium ${
        dark ? "text-white/75" : "text-[#464b56]"
      } ${className}`}
    >
      <span>{text.slice(0, shownCount)}</span>
      {typingActive && <span aria-hidden="true" className="hdn-caret" />}
      {shownCount < text.length && (
        <span aria-hidden="true" className="opacity-0 select-none">
          {text.slice(shownCount)}
        </span>
      )}
    </p>
  );
}

/**
 * Reference DS Component 1 & Motion 3: Tactile Keycap CTA Button with masked slide-up reveal (frames 001, 012, 067, 079).
 */
export function KeycapButton({
  label,
  onClick,
  href,
  variant = "dark",
  size = "md",
  icon = "arrow",
  type = "button",
  className = "",
  ariaLabel,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "dark" | "light";
  size?: "sm" | "md";
  icon?: "arrow" | "check";
  type?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
}) {
  const { ref, visible } = useInViewport<HTMLElement>(0.1);
  const reduced = usePrefersReducedMotion();
  const show = visible || reduced;

  const isDark = variant === "dark";
  const shellClasses = isDark
    ? "bg-gradient-to-b from-[#272730] to-[#131318] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-8px_rgba(21,23,28,0.42),0_2px_5px_rgba(21,23,28,0.16)] hover:from-[#2f2e3b] hover:to-[#181720]"
    : "bg-white text-[#15171c] shadow-[inset_0_1px_0_#ffffff,0_12px_28px_-8px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.9)] hover:bg-[#faf8ff]";

  const padClasses =
    size === "sm"
      ? "h-[40px] pl-[15px] pr-[4px] rounded-[11px] text-[13.5px] gap-2.5"
      : "h-[46px] pl-[18px] pr-[5px] rounded-[13px] text-[14.5px] gap-3";

  const keycapSize = size === "sm" ? "w-[31px] h-[31px] rounded-[8px]" : "w-[36px] h-[36px] rounded-[9.5px]";

  const innerContent = (
    <span
      className="inline-flex items-center gap-[inherit] w-full justify-between"
      style={
        reduced
          ? undefined
          : {
              transform: show ? "translate3d(0,0,0)" : "translate3d(0,115%,0)",
              opacity: show ? 1 : 0,
              transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1) 110ms, opacity 360ms ease 110ms",
            }
      }
    >
      <span className="font-semibold tracking-[-0.015em] whitespace-nowrap">{label}</span>
      <span
        className={`${keycapSize} shrink-0 inline-flex items-center justify-center bg-gradient-to-br from-[#a87bf0] via-[#753fbd] to-[#5c2e92] text-white shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.55),inset_0_-2px_3px_rgba(29,12,62,0.4),0_3px_8px_rgba(92,46,146,0.45)] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]`}
      >
        {icon === "check" ? (
          <Check className="w-4 h-4 stroke-[2.5]" />
        ) : (
          <ArrowUpRight className="w-4 h-4 stroke-[2.4] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
        )}
      </span>
    </span>
  );

  const sharedClass = `group relative inline-flex items-center overflow-hidden select-none cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8655c8] focus-visible:ring-offset-2 ${shellClasses} ${padClasses} ${className}`;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel ?? label}
        className={sharedClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      className={sharedClass}
    >
      {innerContent}
    </button>
  );
}

/**
 * Reference DS Component 2: Eyebrow Section Pill (light recessed & dark frosted glass variants).
 */
export function SectionPill({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12.5px] font-semibold tracking-[-0.01em] ${
        dark
          ? "bg-white/[0.08] text-white/92 border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#f3f1f8] to-[#fcfbff] text-[#15171c] border border-[#5c2e92]/10 shadow-[inset_0_1px_2px_rgba(21,23,28,0.06),0_1px_2px_rgba(92,46,146,0.04)]"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export type GlossyTone = "violet" | "gold" | "blue" | "jade" | "ruby" | "magenta";

const TONE_GRADIENTS: Record<GlossyTone, string> = {
  violet: "from-[#a77bf0] via-[#7640be] to-[#5c2e92] shadow-[0_6px_14px_-4px_rgba(92,46,146,0.48)]",
  gold: "from-[#ffd75e] via-[#ffb80f] to-[#ea8810] shadow-[0_6px_14px_-4px_rgba(234,136,16,0.42)]",
  blue: "from-[#67a7ff] via-[#3577f2] to-[#1e56cb] shadow-[0_6px_14px_-4px_rgba(37,99,235,0.42)]",
  jade: "from-[#59d999] via-[#27a868] to-[#177e4b] shadow-[0_6px_14px_-4px_rgba(23,126,75,0.42)]",
  ruby: "from-[#ff7f8a] via-[#ef4756] to-[#c82534] shadow-[0_6px_14px_-4px_rgba(200,37,52,0.42)]",
  magenta: "from-[#f07be4] via-[#d246c2] to-[#a32795] shadow-[0_6px_14px_-4px_rgba(163,39,149,0.42)]",
};

/**
 * Reference DS Component 3: 3D Glossy Squircle Icon Badge (frames 001, 036, 045, 054).
 */
export function GlossyIcon({
  children,
  tone = "violet",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  tone?: GlossyTone;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "xs"
      ? "w-[22px] h-[22px] rounded-[6.5px]"
      : size === "sm"
      ? "w-[28px] h-[28px] rounded-[8.5px]"
      : size === "lg"
      ? "w-[44px] h-[44px] rounded-[13px]"
      : "w-[36px] h-[36px] rounded-[10.5px]";

  return (
    <span
      className={`${sizeClass} shrink-0 inline-flex items-center justify-center bg-gradient-to-br ${TONE_GRADIENTS[tone]} text-white relative overflow-hidden ${className}`}
      style={{
        boxShadow:
          "inset 0 1.5px 1.5px rgba(255,255,255,0.62), inset 0 -2px 3px rgba(0,0,0,0.22)",
      }}
    >
      {children}
    </span>
  );
}

/**
 * Reference DS Motion 4: Smooth viewport count-up metric with tabular numerals (frames 020–026).
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const { ref, visible } = useInViewport<HTMLSpanElement>(0.2);
  const reduced = usePrefersReducedMotion();
  const isInstant =
    reduced || (typeof window !== "undefined" && typeof IntersectionObserver === "undefined");

  const [display, setDisplay] = useState(isInstant ? value : 0);

  useEffect(() => {
    if (isInstant) {
      setDisplay(value);
      return;
    }
    if (!visible) return;

    let rafId = 0;
    const duration = 920;
    const startTime = performance.now();
    const startVal = value * 0.55;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 4);
      const current = startVal + (value - startVal) * eased;
      setDisplay(current);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, value, isInstant]);

  const formatted = display.toFixed(decimals);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
