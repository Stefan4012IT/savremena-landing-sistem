import { HeroSection } from './components/HeroSection'
import { MicrolearningSections } from './components/MicrolearningSections'
import { CollegePromoSection } from './components/CollegePromoSection'
import { BenefitsSection } from './components/BenefitsSection'
import { SpecialOfferSection } from './components/SpecialOfferSection'
import { EnrollmentHelpSection } from './components/EnrollmentHelpSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { FinalCTASection } from './components/FinalCTASection'
import { LandingDataProvider } from './LandingDataProvider'

export function UpisJeOtvorenIsLanding({ data }) {
  return (
    <LandingDataProvider value={data}>
      <main className="microlearning-advantage-programme-root microlearning-advantage-programme-landing">
        <HeroSection />
        <MicrolearningSections />
        <CollegePromoSection />
        <SpecialOfferSection />
        <BenefitsSection />
        <EnrollmentHelpSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
    </LandingDataProvider>
  )
}
