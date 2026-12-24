import { LeadForm } from './LeadForm'
import { useLandingData } from '../useLandingData'

const phoneNumber = '011/40-11-223'
const phoneHref = 'tel:+381114011223'
const deadline = '5. januara'
const price = '407 evra'

function renderPhoneLink(text) {
  const [before, after] = text.split(phoneNumber)

  if (after === undefined) return text

  return <>{before}<a href={phoneHref}>{phoneNumber}</a>{after}</>
}

function renderClosing(text) {
  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const emphasis = new Set([deadline, price])
  const pattern = new RegExp(`(${[deadline, price].map(escapeRegExp).join('|')})`, 'g')

  return text.split(pattern).map((part, index) => (
    emphasis.has(part)
      ? <strong className="novogodisnja-akcija-sos-sg-enrollment-cta__price" key={`${part}-${index}`}>{part}</strong>
      : part
  ))
}

export function EnrollmentCtaSection() {
  const { enrollmentCta } = useLandingData()

  if (!enrollmentCta) return null

  return (
    <section className="novogodisnja-akcija-sos-sg-enrollment-cta">
      <div className="novogodisnja-akcija-sos-sg-enrollment-cta__inner">
        <div className="novogodisnja-akcija-sos-sg-enrollment-cta__content">
          <p className="novogodisnja-akcija-sos-sg-enrollment-cta__eyebrow">{enrollmentCta.eyebrow}</p>
          <h2>{enrollmentCta.title}</h2>
          {enrollmentCta.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="novogodisnja-akcija-sos-sg-enrollment-cta__highlight">{enrollmentCta.highlight}</p>
          <p>{renderClosing(enrollmentCta.closing)}</p>
        </div>
        <div className="novogodisnja-akcija-sos-sg-enrollment-cta__side">
          <div className="novogodisnja-akcija-sos-sg-enrollment-cta__form-panel" id="prijava-dole">
            <LeadForm
              headerText="Prijavom rezervišete mesto po povlašćenim uslovima koji važe do 5. januara, bez obaveze da izvršite upis."
              headerTextHighlight="povlašćenim uslovima koji važe do 5. januara"
            />
          </div>
          <div className="novogodisnja-akcija-sos-sg-enrollment-cta__steps-wrap">
            <p className="novogodisnja-akcija-sos-sg-enrollment-cta__steps-title">{enrollmentCta.stepsTitle}</p>
            <ol className="novogodisnja-akcija-sos-sg-enrollment-cta__steps">
              {enrollmentCta.steps?.map((step) => <li key={step}>{renderPhoneLink(step)}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
