import { HeroSection } from './components/HeroSection'
import { SchoolIntroSection } from './components/SchoolIntroSection'
import { BlackFridayOfferSection } from './components/BlackFridayOfferSection'
import { QuoteMarqueeSection } from './components/QuoteMarqueeSection'
import { ProgramChoiceSection } from './components/ProgramChoiceSection'
import { PartnerLogosSection } from './components/PartnerLogosSection'
import { StatsSection } from './components/StatsSection'
import { BenefitsSection } from './components/BenefitsSection'
import { EnrollmentCtaSection } from './components/EnrollmentCtaSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { EnrollmentHelpSection } from './components/EnrollmentHelpSection'
import { FooterSection } from './components/FooterSection'
import { LandingDataProvider } from './LandingDataProvider'
import { ContactWidget } from './components/ContactWidget'
import { SnowOverlay } from './components/SnowOverlay'
import { PhotoMarquee } from './components/PhotoMarquee'

export function NewYearSosSgLanding({ data }) {
  return (
    <LandingDataProvider value={data}>
      <main className="landing landing--novogodisnja-akcija-sos-sg">
        <SnowOverlay />
        <ContactWidget />
        <HeroSection />
        <SchoolIntroSection />
        <PhotoMarquee />
        <BlackFridayOfferSection />
        <QuoteMarqueeSection />
        <ProgramChoiceSection />
        <PartnerLogosSection />
        <StatsSection />
        <BenefitsSection />
        <EnrollmentCtaSection />
        <TestimonialsSection />
        <EnrollmentHelpSection />
        <FooterSection />
      </main>
    </LandingDataProvider>
  )
}
