import { useLandingData } from '../useLandingData'

const benefitImageBaseUrl = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/09/sos_benefits_'

export function BenefitsSection() {
  const { benefits, benefitCards = [] } = useLandingData()

  if (!benefits?.title || !benefitCards.length) {
    return null
  }

  return (
    <section className="globtrotters-sos-benefits-section">
      <div className="globtrotters-sos-benefits-section__inner">
        <header className="globtrotters-sos-benefits-section__header">
          {benefits.eyebrow ? <p className="globtrotters-sos-benefits-section__eyebrow">{benefits.eyebrow}</p> : null}
          <h2>{benefits.title}</h2>
          {benefits.text ? <p className="globtrotters-sos-benefits-section__intro">{benefits.text}</p> : null}
        </header>
        <div className="globtrotters-sos-benefits-section__grid">
          {benefitCards.map((benefit, index) => (
            <article className="globtrotters-sos-benefit-card" key={benefit.title}>
              <div className="globtrotters-sos-benefit-card__image" aria-hidden="true">
                <img src={`${benefitImageBaseUrl}${index + 1}.jpg`} alt="" loading="lazy" />
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
