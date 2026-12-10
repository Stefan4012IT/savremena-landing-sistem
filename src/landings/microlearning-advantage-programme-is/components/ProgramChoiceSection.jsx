import cambridgeLogo from '../assets/cambridge-international-logo.webp'
import ministryLogo from '../assets/ministarstvo-prosvete-logo.webp'
import { useLandingData } from '../useLandingData'

export function ProgramChoiceSection() {
  const { programChoice, locale = 'sr' } = useLandingData()

  return (
    <section className="microlearning-advantage-programme-landing-section microlearning-advantage-programme-program-choice" id="savetovanje">
      <div className="microlearning-advantage-programme-landing-container microlearning-advantage-programme-program-choice__grid">
        <div className="microlearning-advantage-programme-program-choice__content">
          <p className="microlearning-advantage-programme-section-header__eyebrow">{programChoice.eyebrow}</p>
          <h2>{programChoice.title}</h2>
          {programChoice.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className="microlearning-advantage-programme-landing-link" href="#prijava">
            {locale === 'en' ? 'Book a programme consultation' : 'Zakazite savetovanje o izboru programa'}
          </a>
        </div>
        <div className="microlearning-advantage-programme-program-choice__logos" aria-label="Akreditacije i programi">
          <div className="microlearning-advantage-programme-program-choice__logo-card">
            <img src={ministryLogo} alt="Ministarstvo prosvete" />
          </div>
          <div className="microlearning-advantage-programme-program-choice__logo-card">
            <img src={cambridgeLogo} alt="Cambridge International Education" />
          </div>
        </div>
      </div>
    </section>
  )
}
