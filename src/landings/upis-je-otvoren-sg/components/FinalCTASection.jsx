import { useLandingData } from '../useLandingData'

const logo = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/12/sg_horizontalni_2027_white.svg'

export function FinalCTASection() {
  const { footer } = useLandingData()

  return (
    <footer className="upis-je-otvoren-sg-landing-footer">
      <div className="upis-je-otvoren-sg-landing-container upis-je-otvoren-sg-landing-footer__inner">
        <img className="upis-je-otvoren-sg-landing-footer__logo" src={logo} alt="Savremena gimnazija" />
        <address className="upis-je-otvoren-sg-landing-footer__contact">
          <span>{footer.addressLine1}</span>
          <span>{footer.addressLine2}</span>
          <a href="tel:+381114011223">{footer.phone}</a>
          <a href={`mailto:${footer.officeEmail}`}>{footer.officeEmail}</a>
          <a href={`mailto:${footer.enrollmentEmail}`}>{footer.enrollmentEmail}</a>
        </address>
      </div>
    </footer>
  )
}
