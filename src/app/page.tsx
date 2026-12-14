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

export default function HomePage() {
  return (
    <SiteProvider initialLocale="vi">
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
