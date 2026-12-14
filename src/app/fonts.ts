import localFont from "next/font/local";

/**
 * Self-hosted Manrope Variable (200–800), subset to full Latin, Latin Extended-A,
 * and 131/131 Vietnamese glyphs (from Brio DS). Used across 100% of HDNodes typography.
 */
export const manrope = localFont({
  src: "../../public/fonts/Manrope-Variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  style: "normal",
  display: "swap",
});
