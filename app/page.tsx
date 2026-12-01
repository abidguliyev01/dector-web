import { HeroSection } from "@/sections/HeroSection";
import { ProblemSection } from "@/sections/ProblemSection";
import { PlatformOverviewSection } from "@/sections/PlatformOverviewSection";
import { EdsScenario } from "@/modules/eds/EdsScenario";
import { ShlScenario } from "@/modules/shl/ShlScenario";
import { PoliScenario } from "@/modules/poli/PoliScenario";
import { ScanScenario } from "@/modules/scan/ScanScenario";
import { AntiScenario } from "@/modules/anti/AntiScenario";
import { TrustSection } from "@/sections/TrustSection";
import { SharedInfraSection } from "@/sections/SharedInfraSection";
import { WhoItsForSection } from "@/sections/WhoItsForSection";
import { VisionSection } from "@/sections/VisionSection";
import { RoadmapSection } from "@/sections/RoadmapSection";
import { ClosingSection } from "@/sections/ClosingSection";

export default function HomePage() {
  return (
    <div className="bg-black">
      <div data-slide="top">
        <HeroSection />
      </div>

      <div data-slide="problem">
        <ProblemSection />
      </div>

      <div data-slide="platform-overview">
        <PlatformOverviewSection />
      </div>

      {/* All Five Scenario Theatres */}
      <div id="modules">
        <div data-slide="module-eds">
          <EdsScenario />
        </div>
        <div data-slide="module-shl">
          <ShlScenario />
        </div>
        <div data-slide="module-poli">
          <PoliScenario />
        </div>
        <div data-slide="module-scan">
          <ScanScenario />
        </div>
        <div data-slide="module-anti">
          <AntiScenario />
        </div>
      </div>

      <div data-slide="trust">
        <TrustSection />
      </div>

      <div data-slide="infrastructure">
        <SharedInfraSection />
      </div>

      <div data-slide="sectors">
        <WhoItsForSection />
      </div>

      <div data-slide="vision">
        <VisionSection />
      </div>

      <div data-slide="roadmap">
        <RoadmapSection />
      </div>

      <div data-slide="request-demo">
        <ClosingSection />
      </div>
    </div>
  );
}
