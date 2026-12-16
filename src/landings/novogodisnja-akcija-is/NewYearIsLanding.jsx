import { HeroSection } from './components/HeroSection'
import { EmotionalTurnSection } from './components/EmotionalTurnSection'
import { PhotoMarqueeSection } from './components/PhotoMarqueeSection'
import { BlackFridayOverviewSection } from './components/BlackFridayOverviewSection'
import { QuoteMarqueeSection } from './components/QuoteMarqueeSection'
import { ModernEducationSection } from './components/ModernEducationSection'
import { PartnerLogosSection } from './components/PartnerLogosSection'
import { SchoolStageSection } from './components/SchoolStageSection'
import { CollegePromoSection } from './components/CollegePromoSection'
import { StatsSection } from './components/StatsSection'
import { BenefitsSection } from './components/BenefitsSection'
import { SpecialOfferSection } from './components/SpecialOfferSection'
import { EnrollmentHelpSection } from './components/EnrollmentHelpSection'
import { EnrollmentCtaSection } from './components/EnrollmentCtaSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { FinalCTASection } from './components/FinalCTASection'
import { ContactWidget } from './components/ContactWidget'
import { SnowOverlay } from './components/SnowOverlay'
import { CanvasBackgroundPreview } from './components/CanvasBackgroundPreview'
import { LandingDataProvider } from './LandingDataProvider'

export function NewYearIsLanding({ data }) {
  const showCanvasPreview = typeof window !== 'undefined'
    && new URLSearchParams(window.location.search).has('canvas-preview')

  return (
    <LandingDataProvider value={data}>
      <main className="novogodisnja-akcija-is-root novogodisnja-akcija-is-landing">
        <SnowOverlay />
        <HeroSection />
        {showCanvasPreview ? <CanvasBackgroundPreview /> : null}
        <EmotionalTurnSection />
        <PhotoMarqueeSection />
        <BlackFridayOverviewSection />
        <QuoteMarqueeSection />
        <ModernEducationSection />
        <StatsSection />
        <PartnerLogosSection />
        <SchoolStageSection stage="primary" />
        <SchoolStageSection stage="secondary" />
        <CollegePromoSection />
        <SpecialOfferSection />
        <BenefitsSection />
        <EnrollmentCtaSection />
        <TestimonialsSection />
        <EnrollmentHelpSection />
        <FinalCTASection />
        <ContactWidget />
      </main>
    </LandingDataProvider>
  )
}
