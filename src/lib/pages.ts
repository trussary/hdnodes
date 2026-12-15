import type { Locale } from "@/lib/locale";
import { VGEO_COPY, VGEO_ORIGINS, vgeoHref } from "@/lib/vgeo";

/**
 * Content pages (D-161): one registry for path, copy, CTA and schema type, used by the page routes,
 * metadata, JSON-LD, sitemap, header nav and footer. Facts only from the existing site copy,
 * `src/lib/vgeo.ts` and VGEO's public /method page.
 */
export type ContentSlug = "brio-class" | "vgeo" | "services" | "about";

export interface ContentItem {
  title: string;
  body: string;
  href?: string;
}

export interface ContentSection {
  id: string;
  heading: string;
  body?: string;
  items?: ContentItem[];
  /** Numbered steps instead of a card grid. */
  ordered?: boolean;
}

export type ContentCta =
  | { kind: "link"; label: string; href: string; external?: boolean }
  | { kind: "inquiry"; label: string };

export interface ContentCopy {
  nav: string;
  metaTitle: string;
  metaDescription: string;
  pill: string;
  h1: string;
  lead: string;
  facts: { label: string; value: string }[];
  sections: ContentSection[];
  cta: ContentCta;
}

export interface ContentPageDef {
  slug: ContentSlug;
  path: `/${ContentSlug}`;
  copy: Record<Locale, ContentCopy>;
}

export const BRIO_CLASS_URL = "https://brioclass.com";

export function vgeoMethodHref(locale: Locale): string {
  return `${VGEO_ORIGINS[locale]}/${locale}/method`;
}

const BRIO: ContentPageDef = {
  slug: "brio-class",
  path: "/brio-class",
  copy: {
    vi: {
      nav: "Brio Class",
      metaTitle: "Brio Class — Không gian làm việc AI cho giáo viên IELTS, CEFR, TOEIC | HDNodes",
      metaDescription:
        "Brio Class là sản phẩm chủ lực của HDNodes: không gian làm việc AI giúp giáo viên IELTS, CEFR và TOEIC soạn bài nhanh và theo dõi hồ sơ 4 kỹ năng.",
      pill: "Sản phẩm chủ lực",
      h1: "Brio Class",
      lead: "Không gian làm việc AI cho giáo viên IELTS, CEFR và TOEIC.",
      facts: [
        { label: "Dành cho", value: "Giáo viên IELTS, CEFR, TOEIC" },
        { label: "Trạng thái", value: "Đang hoạt động" },
        { label: "Địa chỉ", value: "brioclass.com" },
      ],
      sections: [
        {
          id: "what",
          heading: "Brio Class làm gì",
          items: [
            { title: "IELTS & CEFR", body: "Bài giảng bám khung chuẩn quốc tế." },
            { title: "AI Teacher Draft", body: "AI soạn nháp bài giảng cùng giáo viên." },
            { title: "Skill Profile", body: "Hồ sơ 4 kỹ năng cho từng học viên." },
          ],
        },
        {
          id: "start",
          heading: "Bắt đầu thế nào",
          body: "Truy cập brioclass.com để bắt đầu dùng Brio Class.",
        },
        {
          id: "maker",
          heading: "Do HDNodes xây dựng",
          body: "Cùng chuẩn kỹ thuật với mọi dự án phần mềm may đo của HDNodes.",
          items: [
            { title: "Phần mềm may đo", body: "Web, mobile và AI theo yêu cầu.", href: "/services" },
            { title: "Về HDNodes", body: "Hai nhà sáng lập và các sản phẩm.", href: "/about" },
          ],
        },
      ],
      cta: { kind: "link", label: "Mở Brio Class", href: BRIO_CLASS_URL, external: true },
    },
    en: {
      nav: "Brio Class",
      metaTitle: "Brio Class — AI workspace for IELTS, CEFR and TOEIC teachers | HDNodes",
      metaDescription:
        "Brio Class is HDNodes' flagship product: an AI workspace that helps IELTS, CEFR and TOEIC teachers prepare lessons and follow each student's 4-skill profile.",
      pill: "Owned flagship",
      h1: "Brio Class",
      lead: "An AI workspace built for IELTS, CEFR and TOEIC teachers.",
      facts: [
        { label: "For", value: "IELTS, CEFR and TOEIC teachers" },
        { label: "Status", value: "Live" },
        { label: "Where", value: "brioclass.com" },
      ],
      sections: [
        {
          id: "what",
          heading: "What Brio Class does",
          items: [
            { title: "IELTS & CEFR", body: "Lessons aligned to international frameworks." },
            { title: "AI Teacher Draft", body: "Co-pilot lesson drafts, prepared with the teacher." },
            { title: "Skill Profile", body: "A 4-skill profile for every student." },
          ],
        },
        {
          id: "start",
          heading: "How to start",
          body: "Go to brioclass.com to start using Brio Class.",
        },
        {
          id: "maker",
          heading: "Built by HDNodes",
          body: "The same engineering bar as every HDNodes bespoke build.",
          items: [
            { title: "Bespoke software", body: "Web, mobile and AI, built to order.", href: "/services" },
            { title: "About HDNodes", body: "Two founders and their products.", href: "/about" },
          ],
        },
      ],
      cta: { kind: "link", label: "Open Brio Class", href: BRIO_CLASS_URL, external: true },
    },
  },
};

const VGEO: ContentPageDef = {
  slug: "vgeo",
  path: "/vgeo",
  copy: {
    vi: {
      nav: "VGEO",
      metaTitle: "VGEO — Kiểm tra ChatGPT và Gemini có gợi ý doanh nghiệp bạn | HDNodes",
      metaDescription:
        "VGEO kiểm tra doanh nghiệp của bạn có được ChatGPT và Gemini gợi ý hay không, ai được gợi ý thay bạn và cần làm gì. Miễn phí dùng thử, đang thí điểm.",
      pill: "Sản phẩm thứ hai · Thí điểm",
      h1: "VGEO",
      lead: VGEO_COPY.vi.tagline,
      facts: [
        { label: "Dành cho", value: "Doanh nghiệp dịch vụ tại Việt Nam" },
        { label: "Trạng thái", value: `${VGEO_COPY.vi.status} · Miễn phí dùng thử` },
        { label: "Ngôn ngữ", value: "Tiếng Việt & English" },
      ],
      sections: [
        {
          id: "how",
          heading: "Một lần kiểm tra gồm gì",
          ordered: true,
          items: [
            { title: "Câu hỏi", body: "Tối đa 10 câu hỏi như khách hàng vẫn hỏi." },
            {
              title: "Câu trả lời",
              body: "Mỗi câu hỏi gửi ChatGPT hai lần và Gemini một lần, có tìm kiếm web.",
            },
            {
              title: "Đọc kết quả",
              body: "Tìm tên bạn, doanh nghiệp khác được nhắc và website được trích dẫn.",
            },
            { title: "Điểm", body: "Tỉ lệ câu trả lời có nhắc tên doanh nghiệp bạn." },
          ],
        },
        {
          id: "start",
          heading: "Bắt đầu thế nào",
          body: "Nhập tên doanh nghiệp trên VGEO và chạy lượt kiểm tra đầu tiên.",
          items: [
            {
              title: "Phương pháp",
              body: "Cách VGEO hỏi, đọc và chấm điểm.",
              href: vgeoMethodHref("vi"),
            },
          ],
        },
      ],
      cta: { kind: "link", label: VGEO_COPY.vi.cta, href: vgeoHref("vi") },
    },
    en: {
      nav: "VGEO",
      metaTitle: "VGEO — See whether ChatGPT and Gemini recommend your business | HDNodes",
      metaDescription:
        "VGEO shows whether ChatGPT and Gemini recommend your business, who they recommend instead, and what to fix. Free to try, in pilot.",
      pill: "Product #2 · Pilot",
      h1: "VGEO",
      lead: VGEO_COPY.en.tagline,
      facts: [
        { label: "For", value: "Local service businesses in Vietnam" },
        { label: "Status", value: `${VGEO_COPY.en.status} · Free to try` },
        { label: "Languages", value: "Vietnamese & English" },
      ],
      sections: [
        {
          id: "how",
          heading: "What one check does",
          ordered: true,
          items: [
            { title: "Questions", body: "Up to 10 questions, asked the way customers ask." },
            {
              title: "Answers",
              body: "Each question goes to ChatGPT twice and Gemini once, with web search.",
            },
            {
              title: "Reading",
              body: "Finds your name, other businesses named and websites cited.",
            },
            { title: "Score", body: "The share of answers that name your business." },
          ],
        },
        {
          id: "start",
          heading: "How to start",
          body: "Enter your business name on VGEO and run your first check.",
          items: [
            {
              title: "Method",
              body: "How VGEO asks, reads and scores.",
              href: vgeoMethodHref("en"),
            },
          ],
        },
      ],
      cta: { kind: "link", label: VGEO_COPY.en.cta, href: vgeoHref("en") },
    },
  },
};

const SERVICES: ContentPageDef = {
  slug: "services",
  path: "/services",
  copy: {
    vi: {
      nav: "Dịch vụ",
      metaTitle: "Phần mềm may đo theo yêu cầu — Web, Mobile, AI | HDNodes",
      metaDescription:
        "HDNodes thiết kế và lập trình phần mềm may đo cho doanh nghiệp: web, mobile và AI. Làm việc trực tiếp cùng hai nhà sáng lập, bàn giao bản chạy thử mỗi tuần.",
      pill: "Phần mềm may đo",
      h1: "Phần mềm may đo theo yêu cầu",
      lead: "May đo web, mobile và AI sát bài toán doanh nghiệp.",
      facts: [
        { label: "Làm cùng", value: "Hai nhà sáng lập" },
        { label: "Nhịp bàn giao", value: "Bản chạy thử mỗi tuần" },
        { label: "Sở hữu", value: "Toàn bộ mã nguồn & dữ liệu" },
      ],
      sections: [
        {
          id: "build",
          heading: "HDNodes xây gì",
          items: [
            { title: "Web & SaaS", body: "Tốc độ tức thì, giao diện sắc nét mọi thiết bị." },
            { title: "Ứng dụng di động", body: "Một hệ giao diện cho web, tablet và di động." },
            { title: "AI có kiểm soát", body: "Luồng AI chuẩn xác, minh bạch, dễ kiểm tra." },
            { title: "Kiến trúc Core & API", body: "Khớp quy trình thực tế, sẵn sàng mở rộng." },
            { title: "Phân quyền & Bảo mật", body: "Dữ liệu riêng, phân quyền rõ ràng." },
            { title: "Vận hành", body: "Kiểm thử tự động, triển khai, giám sát và sao lưu." },
          ],
        },
        {
          id: "process",
          heading: "Quy trình làm việc",
          ordered: true,
          items: [
            {
              title: "Chốt bài toán & kiến trúc cốt lõi",
              body: "Thống nhất mục tiêu, luồng nghiệp vụ và kiến trúc ngay tuần đầu.",
            },
            {
              title: "Thiết kế & lập trình theo tuần",
              body: "Giao diện tinh gọn, bàn giao bản chạy thử mỗi tuần.",
            },
            {
              title: "Triển khai thực tế & đồng hành mở rộng",
              body: "Bàn giao mã nguồn sạch, giám sát vận hành và mở rộng.",
            },
          ],
        },
        {
          id: "why",
          heading: "Vì sao chọn HDNodes",
          items: [
            {
              title: "Tư duy từ sản phẩm thật",
              body: "Cùng chuẩn kỹ thuật với Brio Class và VGEO.",
              href: "/brio-class",
            },
            {
              title: "Trực tiếp cùng nhà sáng lập",
              body: "Không qua trung gian, trao đổi thẳng với người xây.",
              href: "/about",
            },
          ],
        },
      ],
      cta: { kind: "inquiry", label: "Trao đổi dự án" },
    },
    en: {
      nav: "Services",
      metaTitle: "Bespoke software engineering — web, mobile and AI | HDNodes",
      metaDescription:
        "HDNodes designs and builds bespoke software for businesses: web, mobile and AI systems. Work directly with the two founders, with working demos every week.",
      pill: "Bespoke software",
      h1: "Bespoke software, built to order",
      lead: "Tailor-made web, mobile and AI systems engineered with our founders.",
      facts: [
        { label: "Work with", value: "The two founders" },
        { label: "Cadence", value: "A working demo every week" },
        { label: "Ownership", value: "All source code and data" },
      ],
      sections: [
        {
          id: "build",
          heading: "What HDNodes builds",
          items: [
            { title: "Web & SaaS", body: "Fast, resilient web platforms with product-grade polish." },
            { title: "Mobile apps", body: "One design system across web, tablet and mobile." },
            { title: "Controlled AI", body: "Reliable, auditable AI workflows." },
            { title: "Core system & API", body: "Shaped around your operations, built to scale." },
            { title: "RBAC & security", body: "Private data and clear access control." },
            { title: "Operations", body: "Automated tests, deploys, monitoring and backups." },
          ],
        },
        {
          id: "process",
          heading: "How an engagement works",
          ordered: true,
          items: [
            {
              title: "Scope & core architecture",
              body: "Align goals, workflows and core system architecture in week one.",
            },
            {
              title: "Weekly design & engineering sprints",
              body: "Clean interfaces and working software demos delivered every week.",
            },
            {
              title: "Production launch & scale",
              body: "Launch clean code with full ownership, monitoring and room to scale.",
            },
          ],
        },
        {
          id: "why",
          heading: "Why HDNodes",
          items: [
            {
              title: "Engineered by product builders",
              body: "The same bar as Brio Class and VGEO.",
              href: "/brio-class",
            },
            {
              title: "Direct founder work",
              body: "No middle layers: talk to the people building it.",
              href: "/about",
            },
          ],
        },
      ],
      cta: { kind: "inquiry", label: "Start a project" },
    },
  },
};

const ABOUT: ContentPageDef = {
  slug: "about",
  path: "/about",
  copy: {
    vi: {
      nav: "Về HDNodes",
      metaTitle: "Về HDNodes — Studio sản phẩm công nghệ & phần mềm may đo",
      metaDescription:
        "HDNodes xây sản phẩm riêng (Brio Class, VGEO) và may đo phần mềm cho doanh nghiệp. Đồng sáng lập bởi Dave Nguyen và Kelvin Pham. hdnodes.vn · hdnodes.com.",
      pill: "Về chúng tôi",
      h1: "Về HDNodes",
      lead: "Hai hướng đi, một chuẩn kỹ thuật: sản phẩm riêng và phần mềm may đo.",
      facts: [
        { label: "Đồng sáng lập", value: "Dave Nguyen & Kelvin Pham" },
        { label: "Sản phẩm", value: "Brio Class · VGEO" },
        { label: "Website", value: "hdnodes.vn · hdnodes.com" },
      ],
      sections: [
        {
          id: "mission",
          heading: "Sứ mệnh",
          body: "Phát triển sản phẩm riêng và may đo phần mềm cho doanh nghiệp, cùng một chuẩn kỹ thuật.",
        },
        {
          id: "founders",
          heading: "Hai nhà sáng lập",
          items: [
            {
              title: "Dave Nguyen",
              body: "Co-Founder · Kiến trúc Sản phẩm & Hệ thống. Kiến trúc sản phẩm và giao diện cho Brio Class và các dự án riêng.",
            },
            {
              title: "Kelvin Pham",
              body: "Co-Founder · Kỹ thuật Lõi & Nền tảng. Xây dựng lõi kỹ thuật, luồng AI và hạ tầng bền bỉ.",
            },
          ],
        },
        {
          id: "products",
          heading: "Sản phẩm & dịch vụ",
          items: [
            { title: "Brio Class", body: "Không gian làm việc AI cho giáo viên.", href: "/brio-class" },
            { title: "VGEO", body: VGEO_COPY.vi.short, href: "/vgeo" },
            { title: "HDNodes Lab", body: "Loạt sản phẩm SaaS và AI tiếp theo, đang ươm." },
            { title: "Phần mềm may đo", body: "Web, mobile và AI theo yêu cầu.", href: "/services" },
          ],
        },
        {
          id: "contact",
          heading: "Liên hệ",
          items: [
            { title: "support@hdnodes.vn", body: "Tiếng Việt", href: "mailto:support@hdnodes.vn" },
            { title: "support@hdnodes.com", body: "English", href: "mailto:support@hdnodes.com" },
          ],
        },
      ],
      cta: { kind: "inquiry", label: "Liên hệ HDNodes" },
    },
    en: {
      nav: "About",
      metaTitle: "About HDNodes — software product studio & bespoke engineering",
      metaDescription:
        "HDNodes builds its own products (Brio Class, VGEO) and bespoke software for businesses. Founded by Dave Nguyen and Kelvin Pham. hdnodes.com · hdnodes.vn.",
      pill: "About us",
      h1: "About HDNodes",
      lead: "Two pillars, one engineering bar: our own products and bespoke software.",
      facts: [
        { label: "Founders", value: "Dave Nguyen & Kelvin Pham" },
        { label: "Products", value: "Brio Class · VGEO" },
        { label: "Web", value: "hdnodes.com · hdnodes.vn" },
      ],
      sections: [
        {
          id: "mission",
          heading: "Mission",
          body: "Build our own flagship products and engineer bespoke software for businesses, to the same bar.",
        },
        {
          id: "founders",
          heading: "The two founders",
          items: [
            {
              title: "Dave Nguyen",
              body: "Co-Founder · Product & Systems Architecture. Architects product strategy and interfaces across Brio Class and bespoke software.",
            },
            {
              title: "Kelvin Pham",
              body: "Co-Founder · Engineering & Platform Craft. Engineers core platforms, AI pipelines and cloud infrastructure.",
            },
          ],
        },
        {
          id: "products",
          heading: "Products & services",
          items: [
            { title: "Brio Class", body: "An AI workspace for teachers.", href: "/brio-class" },
            { title: "VGEO", body: VGEO_COPY.en.short, href: "/vgeo" },
            { title: "HDNodes Lab", body: "The next vertical SaaS and AI products, in the lab." },
            { title: "Bespoke software", body: "Web, mobile and AI, built to order.", href: "/services" },
          ],
        },
        {
          id: "contact",
          heading: "Contact",
          items: [
            { title: "support@hdnodes.com", body: "English", href: "mailto:support@hdnodes.com" },
            { title: "support@hdnodes.vn", body: "Vietnamese", href: "mailto:support@hdnodes.vn" },
          ],
        },
      ],
      cta: { kind: "inquiry", label: "Talk to HDNodes" },
    },
  },
};

export const CONTENT_PAGES: readonly ContentPageDef[] = [BRIO, VGEO, SERVICES, ABOUT];

export function contentPage(slug: ContentSlug): ContentPageDef {
  const page = CONTENT_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown content page: ${slug}`);
  return page;
}

/** Home breadcrumb label per language. */
export const HOME_LABEL: Record<Locale, string> = { vi: "Trang chủ", en: "Home" };

/** Shared chrome strings for the content pages. */
export const CONTENT_UI: Record<
  Locale,
  {
    navAria: string;
    breadcrumbAria: string;
    langLabel: string;
    langName: string;
    homeAria: string;
    factsAria: string;
    contactCta: string;
  }
> = {
  vi: {
    navAria: "Các trang của HDNodes",
    breadcrumbAria: "Đường dẫn",
    langLabel: "EN",
    langName: "English (hdnodes.com)",
    homeAria: "Trang chủ HDNodes",
    factsAria: "Thông tin chính",
    contactCta: "Liên hệ",
  },
  en: {
    navAria: "HDNodes pages",
    breadcrumbAria: "Breadcrumb",
    langLabel: "VI",
    langName: "Tiếng Việt (hdnodes.vn)",
    homeAria: "HDNodes home",
    factsAria: "Key facts",
    contactCta: "Contact",
  },
};
