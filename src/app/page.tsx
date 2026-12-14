import { headers } from "next/headers";
import { resolveLocaleFromHost } from "@/lib/locale";
import { SiteProvider } from "@/context/SiteContext";
import { NavbarHero } from "@/components/sections/NavbarHero";
import { PillarsShowcase } from "@/components/sections/PillarsShowcase";
import { CraftSplitMetrics } from "@/components/sections/CraftSplitMetrics";
import { DarkBentoGrid } from "@/components/sections/DarkBentoGrid";
import { HubConvergence } from "@/components/sections/HubConvergence";
import { DeviceSatellites } from "@/components/sections/DeviceSatellites";
import { ProcessFounders } from "@/components/sections/ProcessFounders";
import { CtaFooter } from "@/components/sections/CtaFooter";
import { InquiryModal } from "@/components/sections/InquiryModal";

export default async function HomePage({
  searchParams,
}: {
  searchParams?: Promise<{ lang?: string | string[] }>;
}) {
  const [hdrs, resolvedParams] = await Promise.all([
    headers(),
    searchParams ?? Promise.resolve({} as { lang?: string | string[] }),
  ]);
  const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
  const rawLang = Array.isArray(resolvedParams.lang)
    ? resolvedParams.lang[0]
    : resolvedParams.lang;
  const initialLocale =
    rawLang === "en" || rawLang === "vi"
      ? rawLang
      : resolveLocaleFromHost(host);

  return (
    <SiteProvider initialLocale={initialLocale}>
      <div className="min-h-screen flex flex-col bg-white text-[#15171c]">
        <NavbarHero />
        <main className="flex-1">
          <PillarsShowcase />
          <CraftSplitMetrics />
          <DarkBentoGrid />
          <HubConvergence />
          <DeviceSatellites />
          <ProcessFounders />
          <CtaFooter />
        </main>
        <InquiryModal />
      </div>
    </SiteProvider>
  );
}
