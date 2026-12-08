import { LeadForm } from './LeadForm'
import { useLandingData } from '../useLandingData'
import cambridgeLogo from '../../novo-odeljenje/assets/logos/cambridge-logo-white.png'

const heroImage = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/10/softskill_hero_img_1.1.png'
const heroImageMobile = heroImage
const sosLogo = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/12/SOS_horizontalni.svg'

export function HeroSection() {
  const { hero } = useLandingData()
  const titleParts = hero.title.split('već i šta ume.')
  const conclusionParts = hero.conclusion.split('18.12.')
  const freeProgramParts = conclusionParts[1]?.split('potpuno besplatno.') ?? []

  return (
    <section className="lifeskills-sos-hero">
      <header className="lifeskills-sos-hero__header" aria-label="Glavna navigacija">
        <a className="lifeskills-sos-hero__logo" href="/lifeskills" aria-label="Početna">
          <img src={sosLogo} alt="Savremena osnovna škola" />
        </a>
        <div className="lifeskills-sos-hero__institution-logos" aria-label="Institucionalni logotipi">
          <img src={cambridgeLogo} alt="Cambridge International Education" />
          <img src="https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/07/ministarstvo_prosvete_logo_color_white.png" alt="Ministarstvo prosvete" />
        </div>
      </header>
      <div className="lifeskills-sos-hero__inner">
        <div className="lifeskills-sos-hero__content">
          <h1>
            {titleParts[0]}
            {titleParts.length > 1 ? <strong>već i šta ume.</strong> : null}
          </h1>
          {hero.subtitle ? <p className="lifeskills-sos-hero__subtitle">{hero.subtitle}</p> : null}
          <div className="lifeskills-sos-hero__visual-wrap">
            <img className="lifeskills-sos-hero__visual lifeskills-sos-hero__visual--desktop" src={heroImage} alt="Učenik i nastavnica Savremene" />
            <img
              className="lifeskills-sos-hero__visual lifeskills-sos-hero__visual--mobile"
              src={heroImageMobile}
              alt="Učenik i nastavnica Savremene"
            />
          </div>
          <div className="lifeskills-sos-hero__copy">
            {hero.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="lifeskills-sos-hero__skills" aria-label="Veštine koje razvijamo">
            {hero.skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
          <p className="lifeskills-sos-hero__conclusion">
            {conclusionParts[0]}
            {conclusionParts.length > 1 ? (
              <>
                <strong>18.12.</strong>
                {freeProgramParts[0]}
                {freeProgramParts.length > 1 ? <><strong>potpuno besplatno.</strong>{freeProgramParts[1]}</> : null}
              </>
            ) : null}
          </p>
        </div>
      </div>
      <div className="lifeskills-sos-hero__form-panel" id="prijava">
        <LeadForm introText="Svi koji se prijave do 18.12. dobijaju besplatan Life Skills program u vrednosti od 2.000 evra." />
      </div>
    </section>
  )
}
