import { HeroSection } from './components/HeroSection'
import { WaitingListSection } from './components/WaitingListSection'
import { SkillsInPracticeSection } from './components/SkillsInPracticeSection'
import { PartnerLogosSection } from './components/PartnerLogosSection'
import { StatsSection } from './components/StatsSection'
import { BenefitsSection } from './components/BenefitsSection'
import { SpecialOfferSection } from './components/SpecialOfferSection'
import { EnrollmentCtaSection } from './components/EnrollmentCtaSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { EnrollmentHelpSection } from './components/EnrollmentHelpSection'
import { FooterSection } from './components/FooterSection'
import { LandingDataProvider } from './LandingDataProvider'

export function LifeskillsSosLanding({ data }) {
  return (
    <LandingDataProvider value={data}>
      <main className="landing landing--lifeskills-sos">
        <HeroSection />
        <WaitingListSection />
        <SkillsInPracticeSection />
        <PartnerLogosSection />
        <StatsSection />
        <BenefitsSection />
        <SpecialOfferSection />
        <EnrollmentCtaSection />
        <TestimonialsSection />
        <EnrollmentHelpSection />
        <FooterSection />
      </main>
    </LandingDataProvider>
  )
}
