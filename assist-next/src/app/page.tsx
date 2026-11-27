import { ehrCarousel, hospitalCarousel } from "@/data/home";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoCarouselSection } from "@/components/sections/LogoCarouselSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";
import { SafetyStatsSection } from "@/components/sections/SafetyStatsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { CaseStudyFaqSection } from "@/components/sections/CaseStudyFaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoCarouselSection
        heading={hospitalCarousel.heading}
        headingItalic={hospitalCarousel.headingItalic}
        logos={hospitalCarousel.logos}
        ariaLabel="Trusted Hospitals Carousel"
      />
      <SolutionsSection />
      <LogoCarouselSection
        heading={ehrCarousel.heading}
        headingItalic={ehrCarousel.headingItalic}
        logos={ehrCarousel.logos}
        ariaLabel="EHR Integrations Carousel"
      />
      <SpecialtiesSection />
      <SafetyStatsSection />
      <HowItWorksSection />
      <CaseStudyFaqSection />
    </>
  );
}
