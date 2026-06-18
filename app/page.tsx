import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FeaturesSection } from "@/components/sections/features-section";
import { GettingStartedSection } from "@/components/sections/getting-started-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LearnMoreSection } from "@/components/sections/learn-more-section";
import { WhatIsSection } from "@/components/sections/what-is-section";
import { WorkflowSection } from "@/components/sections/workflow-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <WhatIsSection />
        <FeaturesSection />
        <GettingStartedSection />
        <WorkflowSection />
        <LearnMoreSection />
      </main>
      <SiteFooter />
    </>
  );
}
