
import HeroSection from "@/components/hero-section";
import LogoAnimations from "@/components/logo-animations";
import FeatureSection from "@/components/feature-section";
import MainBanner from "@/components/main-banner";
import WorkFlow from "@/components/work-flow";
import ClientWrapper from "@/components/ClientWrapper";
import SessionWrapper from "@/components/SessionWrapper";

export default function HomePage() {
  return (
    <SessionWrapper>
      <ClientWrapper>
        <HeroSection />
         <LogoAnimations />

          <FeatureSection />
           <MainBanner />
           <WorkFlow />
      </ClientWrapper>
    </SessionWrapper>
  );
}
