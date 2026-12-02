import { getHomeJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import {
  ProblemSection,
  StatsStrip,
} from "@/components/sections/StatsAndProblemSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { OwnershipJourneySection } from "@/components/sections/OwnershipJourneySection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { AsoShowcaseSection } from "@/components/sections/AsoShowcaseSection";
import { TimelineAndComparisonSection } from "@/components/sections/TimelineAndComparisonSection";
import { TestimonialsAndSecuritySection } from "@/components/sections/TestimonialsAndSecuritySection";
import { PackagesAndLeadSection } from "@/components/sections/PackagesAndLeadSection";
import {
  FaqSection,
  FinalCtaSection,
  FloatingWhatsApp,
  Footer,
} from "@/components/sections/FaqFinalAndFooterSection";

export default function HomePage() {
  const jsonLdSchemas = getHomeJsonLd();

  return (
    <>
      {jsonLdSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Navbar />
      <main id="main-content">
        <HeroSection />
        <StatsStrip />
        <ProblemSection />
        <HowItWorksSection />
        <OwnershipJourneySection />
        <ServicesBentoSection />
        <AsoShowcaseSection />
        <TimelineAndComparisonSection />
        <TestimonialsAndSecuritySection />
        <PackagesAndLeadSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
