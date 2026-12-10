import { useLandingData } from '../useLandingData'

export function SpecialOfferSection() {
  const { specialOffer, locale = 'sr' } = useLandingData()

  return (
    <section className="microlearning-advantage-programme-landing-section microlearning-advantage-programme-special-offer">
      <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-special-offer__box">
        <div>
          <p className="microlearning-advantage-programme-special-offer__eyebrow">{specialOffer.eyebrow}</p>
          <h2>{specialOffer.title}</h2>
        </div>
        <a className="microlearning-advantage-programme-landing-link microlearning-advantage-programme-landing-link--light" href="#prijava">
          {locale === 'en' ? 'Secure your place in the 2027/28 generation' : 'Obezbedite mesto u generaciji 2027/28'}
        </a>
      </div>
    </section>
  )
}
