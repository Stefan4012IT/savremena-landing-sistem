import { useLandingData } from '../useLandingData'

export function SpecialConditionsSection() {
  const { specialConditions } = useLandingData()
  const paragraphs = specialConditions?.paragraphs ?? []

  return (
    <section className="microlearning-advantage-programme-landing-section microlearning-advantage-programme-special-conditions">
      <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-special-conditions__grid">
        <div className="microlearning-advantage-programme-special-conditions__content">
          {specialConditions.eyebrow ? (
            <p className="microlearning-advantage-programme-section-header__eyebrow">{specialConditions.eyebrow}</p>
          ) : null}
          <h2>{specialConditions.title}</h2>
          {paragraphs.map((paragraph, index) => (
            <p className="microlearning-advantage-programme-special-conditions__paragraph" key={paragraph} data-index={index}>
              {paragraph}
            </p>
          ))}
          <p className="microlearning-advantage-programme-special-conditions__cta">{specialConditions.ctaText}</p>
        </div>
        <div className="microlearning-advantage-programme-special-conditions__visual">
          {specialConditions.imageUrl ? (
            <img src={specialConditions.imageUrl} alt="" />
          ) : (
            <span>{specialConditions.imagePlaceholder}</span>
          )}
        </div>
      </div>
    </section>
  )
}
