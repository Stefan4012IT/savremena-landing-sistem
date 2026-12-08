import { LeadForm } from './LeadForm'
import { useLandingData } from '../useLandingData'

export function EnrollmentCtaSection() {
  const { enrollmentCta } = useLandingData()

  if (!enrollmentCta) return null

  return (
    <section className="lifeskills-sos-enrollment-cta">
      <div className="lifeskills-sos-enrollment-cta__inner">
        <div className="lifeskills-sos-enrollment-cta__content">
          <p className="lifeskills-sos-enrollment-cta__eyebrow">{enrollmentCta.eyebrow}</p>
          <h2>{enrollmentCta.title}</h2>
          <p>{enrollmentCta.text}</p>
          <p className="lifeskills-sos-enrollment-cta__highlight">{enrollmentCta.highlight}</p>
          <p className="lifeskills-sos-enrollment-cta__signature">{enrollmentCta.signature}</p>
        </div>
        <div className="lifeskills-sos-enrollment-cta__form-panel" id="prijava-lifeskills">
          <LeadForm introText="Saznajte više o programu i obezbedite detetu obrazovanje za budućnost." />
        </div>
      </div>
    </section>
  )
}
