import { useLandingData } from '../useLandingData'

export function SpecialOfferSection() {
  const { lifeSkillsGift } = useLandingData()

  if (!lifeSkillsGift?.title) {
    return null
  }

  return (
    <section className="globtrotters-sos-special-offer">
      <div className="globtrotters-sos-special-offer__box">
        <div>
          <h2>{lifeSkillsGift.title}</h2>
          {lifeSkillsGift.deadline ? <p className="globtrotters-sos-special-offer__deadline">{lifeSkillsGift.deadline}</p> : null}
        </div>
        <a className="globtrotters-sos-special-offer__link" href="#prijava-globtrotters">
          OSVOJITE VREDAN POKLON &rarr;
        </a>
      </div>
    </section>
  )
}
