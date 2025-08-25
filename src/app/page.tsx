import { FeatureSection } from "@/components/sections/feature";
import { HeroSection } from "@/components/sections/hero";

export default function HomePage() {
  return (
    <div className="space-y-16 lg:space-y-24">
      <HeroSection />
      <FeatureSection />
    </div>
  );
}
