import { SITE_CONFIG } from "@/config/site";
import { fetchMetadataTemplate } from "@/utils/metadata";

import { Hero } from "@/components/Hero";
import { StatsCounter } from "@/components/StatsCounter";
import { AboutUsSection } from "@/components/AboutUsSection";
import { StudioDifference } from "@/components/StudioDifference";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { PartnersBanner } from "@/components/PartnersBanner";
import { AccoladesSection } from "@/components/AccoladesSection";
import { ContactSection } from "@/components/ContactSection";

export default async function HomePage() {
  const metadata = await fetchMetadataTemplate(SITE_CONFIG.metadataKeys.home);

  return (
    <>
      <Hero metadata={metadata} />
      <StatsCounter metadata={metadata} />
      <AboutUsSection metadata={metadata} />
      <StudioDifference metadata={metadata} />
      <ServicesSection metadata={metadata} />
      <TestimonialsSection metadata={metadata} />
      <ProjectShowcase metadata={metadata} />
      <PartnersBanner metadata={metadata} />
      <AccoladesSection metadata={metadata} />
      <ContactSection metadata={metadata} />
    </>
  );
}
