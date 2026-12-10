import { useLandingData } from '../useLandingData'

export function FinalCTASection() {
  const { footer } = useLandingData()
  const phoneHref = footer.phone.replace(/[^\d+]/g, '').replace('+3810', '+381')

  return (
    <footer className="microlearning-advantage-programme-landing-footer">
      <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-landing-footer__inner">
        <img className="microlearning-advantage-programme-landing-footer__logo" src="https://www.international-school.edu.rs/wp-content/uploads/2026/12/IS_horizontalni_negativ_white_2027.svg" alt="International School" />
        <address className="microlearning-advantage-programme-landing-footer__contact">
          <span>{footer.addressLine1}</span>
          <span>{footer.addressLine2}</span>
          {footer.secondaryAddress ? <span>{footer.secondaryAddress}</span> : null}
          <a href={`tel:${phoneHref}`}>{footer.phone}</a>
          <a href={`mailto:${footer.officeEmail}`}>{footer.officeEmail}</a>
          <a href={`mailto:${footer.enrollmentEmail}`}>{footer.enrollmentEmail}</a>
        </address>
      </div>
    </footer>
  )
}
