import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { manrope } from "./fonts";
import { resolveLocaleFromHost } from "@/lib/locale";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5c2e92",
};

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
  const locale = resolveLocaleFromHost(host);
  const isVi = locale === "vi";
  const siteUrl = isVi ? "https://hdnodes.vn" : "https://hdnodes.com";
  const ogImagePath = "/brand/og-image.jpg";
  const ogAlt = isVi
    ? "HDNodes — Studio Sản Phẩm Công Nghệ & Phần Mềm May Đo (Sở hữu Brio Class & VGEO)"
    : "HDNodes — Software Product Studio & Bespoke Engineering (Creator of Brio Class & VGEO)";

  return {
    metadataBase: new URL(siteUrl),
    applicationName: "HDNodes",
    title: isVi
      ? "HDNodes — Studio Sản Phẩm Công Nghệ & Phần Mềm May Đo"
      : "HDNodes — Software Product Studio & Bespoke Engineering",
    description: isVi
      ? "HDNodes (hdnodes.vn · hdnodes.com) sở hữu Brio Class và VGEO, phát triển hệ sinh thái sản phẩm công nghệ và may đo phần mềm chuyên sâu theo yêu cầu. Đồng sáng lập bởi Dave Nguyen & Kelvin Pham."
      : "HDNodes (hdnodes.com · hdnodes.vn) builds proprietary software products including Brio Class and VGEO and delivers bespoke enterprise engineering. Founded by Dave Nguyen & Kelvin Pham.",
    keywords: isVi
      ? [
          "HDNodes",
          "hdnodes.vn",
          "Brio Class",
          "VGEO",
          "phần mềm may đo",
          "gia công phần mềm theo yêu cầu",
          "studio sản phẩm công nghệ",
          "phần mềm doanh nghiệp",
          "ứng dụng AI",
          "SaaS Việt Nam",
          "Dave Nguyen",
          "Kelvin Pham",
        ]
      : [
          "HDNodes",
          "hdnodes.com",
          "Brio Class",
          "VGEO",
          "software product studio",
          "bespoke software engineering",
          "custom enterprise software",
          "AI software development",
          "SaaS product studio",
          "web and mobile engineering",
          "Dave Nguyen",
          "Kelvin Pham",
        ],
    authors: [{ name: "Dave Nguyen" }, { name: "Kelvin Pham" }],
    creator: "HDNodes",
    publisher: "HDNodes",
    category: "technology",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: siteUrl,
      languages: {
        "vi-VN": "https://hdnodes.vn",
        "en-US": "https://hdnodes.com",
        "x-default": "https://hdnodes.com",
      },
    },
    openGraph: {
      type: "website",
      locale: isVi ? "vi_VN" : "en_US",
      alternateLocale: isVi ? ["en_US"] : ["vi_VN"],
      siteName: "HDNodes",
      title: isVi
        ? "HDNodes — Xây Sản Phẩm Riêng & May Đo Phần Mềm Chuẩn"
        : "HDNodes — Own Software Products & Bespoke Systems",
      description: isVi
        ? "Đơn vị sở hữu Brio Class, VGEO và phát triển phần mềm may đo chuyên sâu cho doanh nghiệp. Đồng sáng lập bởi Dave Nguyen & Kelvin Pham."
        : "Creator of Brio Class, VGEO & bespoke software engineering studio. Founded by Dave Nguyen & Kelvin Pham.",
      url: siteUrl,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isVi
        ? "HDNodes — Studio Sản Phẩm Công Nghệ & Phần Mềm May Đo"
        : "HDNodes — Software Product Studio & Bespoke Engineering",
      description: isVi
        ? "Sở hữu Brio Class, VGEO và may đo phần mềm chuyên sâu cho doanh nghiệp. Đồng sáng lập bởi Dave Nguyen & Kelvin Pham."
        : "Home of Brio Class, VGEO and tailor-made enterprise software. Founded by Dave Nguyen & Kelvin Pham.",
      images: [
        {
          url: ogImagePath,
          alt: ogAlt,
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
  const initialLocale = resolveLocaleFromHost(host);
  const isVi = initialLocale === "vi";
  const siteUrl = isVi ? "https://hdnodes.vn" : "https://hdnodes.com";
  const ogImagePath = "/brand/og-image.jpg";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://hdnodes.com/#organization",
        name: "HDNodes",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/brand/hdnodes-mark.png`,
          width: 512,
          height: 512,
        },
        image: `${siteUrl}${ogImagePath}`,
        email: isVi ? "support@hdnodes.vn" : "support@hdnodes.com",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "support@hdnodes.com",
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "support@hdnodes.vn",
            availableLanguage: ["Vietnamese"],
          },
        ],
        sameAs: ["https://hdnodes.com", "https://hdnodes.vn", "https://brioclass.com", "https://vgeo.hdnodes.com", "https://vgeo.hdnodes.vn"],
        founders: [
          { "@type": "Person", name: "Dave Nguyen" },
          { "@type": "Person", name: "Kelvin Pham" },
        ],
        owns: [
          {
            "@type": "SoftwareApplication",
            name: "Brio Class",
            url: "https://brioclass.com",
            applicationCategory: "EducationalApplication",
          },
          {
            "@type": "SoftwareApplication",
            name: "VGEO",
            url: isVi ? "https://vgeo.hdnodes.vn/vi" : "https://vgeo.hdnodes.com/en",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            inLanguage: ["vi", "en"],
            description: isVi
              ? "Kiểm tra doanh nghiệp của bạn có được ChatGPT và Gemini gợi ý hay không, ai đang được gợi ý thay bạn, và cần làm gì để được nhắc đến."
              : "See whether ChatGPT and Gemini recommend your business, who they recommend instead, and what to fix.",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "HDNodes",
        inLanguage: isVi ? "vi-VN" : "en-US",
        publisher: {
          "@id": "https://hdnodes.com/#organization",
        },
      },
    ],
  };

  return (
    <html lang={initialLocale} className={manrope.variable}>
      <body className="font-sans antialiased bg-white text-[#15171c] selection:bg-[#5c2e92] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
