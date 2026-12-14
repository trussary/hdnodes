import type { Metadata } from "next";
import { manrope } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hdnodes.com"),
  title: "HDNodes — Software Product Studio & Bespoke Engineering",
  description:
    "HDNodes (hdnodes.com · hdnodes.vn) sở hữu Brio Class, phát triển hệ sinh thái sản phẩm công nghệ và may đo phần mềm chuyên sâu theo yêu cầu. Founded by Dave Nguyen & Kelvin Pham.",
  alternates: {
    canonical: "https://hdnodes.com",
    languages: {
      "vi-VN": "https://hdnodes.vn",
      "en-US": "https://hdnodes.com",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HDNodes",
    title: "HDNodes — Own Software Products & Bespoke Systems",
    description:
      "Creator of Brio Class & bespoke software engineering studio. Founded by Dave Nguyen & Kelvin Pham.",
    url: "https://hdnodes.com",
    images: [
      {
        url: "/images/studio-nodes.jpg",
        width: 1024,
        height: 1024,
        alt: "HDNodes Product Studio & Bespoke Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HDNodes — Software Product Studio & Bespoke Engineering",
    description:
      "Home of Brio Class and tailor-made enterprise software. Founded by Dave Nguyen & Kelvin Pham.",
    images: ["/images/studio-nodes.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HDNodes",
  url: "https://hdnodes.com",
  sameAs: ["https://hdnodes.vn", "https://brioclass.com"],
  founders: [
    { "@type": "Person", name: "Dave Nguyen" },
    { "@type": "Person", name: "Kelvin Pham" },
  ],
  owns: {
    "@type": "SoftwareApplication",
    name: "Brio Class",
    url: "https://brioclass.com",
    applicationCategory: "EducationalApplication",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={manrope.variable}>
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
