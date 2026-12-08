import { useLandingData } from '../useLandingData'

export function SpecialOfferSection() {
  const { lifeSkillsGift } = useLandingData()

  if (!lifeSkillsGift?.title) {
    return null
  }

  return (
    <section className="lifeskills-sos-special-offer">
      <div className="lifeskills-sos-special-offer__box">
        <div>
          <p className="lifeskills-sos-special-offer__eyebrow">{lifeSkillsGift.eyebrow}</p>
          <h2>{lifeSkillsGift.title}</h2>
          {lifeSkillsGift.deadline ? <p className="lifeskills-sos-special-offer__deadline">{lifeSkillsGift.deadline}</p> : null}
        </div>
        <a className="lifeskills-sos-special-offer__link" href="#prijava-lifeskills">
          OSVOJITE VREDAN POKLON &rarr;
        </a>
      </div>
    </section>
  )
}
