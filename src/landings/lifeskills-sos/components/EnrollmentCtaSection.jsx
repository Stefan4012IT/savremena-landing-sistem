import { LeadForm } from './LeadForm'
import { useLandingData } from '../useLandingData'

export function EnrollmentCtaSection() {
  const { enrollmentCta } = useLandingData()

  if (!enrollmentCta) return null

  return (
    <section className="lifeskills-sos-enrollment-cta">
      <div className="lifeskills-sos-enrollment-cta__inner">
        <div className="lifeskills-sos-enrollment-cta__content">
          <h2>{enrollmentCta.title}</h2>
          {Array.isArray(enrollmentCta.text)
            ? enrollmentCta.text.map((paragraph, index) => (
                <p className={index === 2 ? 'lifeskills-sos-enrollment-cta__offer-copy' : undefined} key={paragraph}>
                  {paragraph}
                </p>
              ))
            : <p>{enrollmentCta.text}</p>}
          <p className="lifeskills-sos-enrollment-cta__signature">{enrollmentCta.signature}</p>
        </div>
        <div className="lifeskills-sos-enrollment-cta__form-panel" id="prijava-lifeskills">
          <LeadForm introText="Svi koji se prijave do 18.12. dobijaju besplatan Life Skills program u vrednosti od 2.000 evra." />
        </div>
      </div>
    </section>
  )
}
