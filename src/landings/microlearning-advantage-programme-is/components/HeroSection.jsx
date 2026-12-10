import cambridgeLogo from '../assets/logos/cambridge-logo-white.png'
import { LeadForm } from './LeadForm'
import { useLandingData } from '../useLandingData'

export function HeroSection() {
  const { locale = 'sr' } = useLandingData()
  const isEnglish = locale === 'en'
  const homeHref = isEnglish ? '/en/microlearning-advantage-programme' : '/microlearning-advantage-programme'
  const languageHref = isEnglish ? '/microlearning-advantage-programme' : '/en/microlearning-advantage-programme'
  const languageFlag = isEnglish
    ? 'https://www.international-school.edu.rs/wp-content/uploads/2026/09/is_srb_flag.png'
    : 'https://www.international-school.edu.rs/wp-content/uploads/2026/09/is_eng_flag.png'

  return (
    <section
      className="microlearning-advantage-programme-hero"
    >
      <header className="microlearning-advantage-programme-hero__header" aria-label={isEnglish ? 'Main navigation' : 'Glavna navigacija'}>
        <a className="microlearning-advantage-programme-hero__logo" href={homeHref} aria-label={isEnglish ? 'Home' : 'Početna'}>
          <img src="https://sr.international-school.edu.rs/wp-content/uploads/2026/11/is_logo_2027_color-white.svg" alt="International School" />
        </a>
        <div className="microlearning-advantage-programme-hero__institution-logos" aria-label={isEnglish ? 'Institutional logos and language switcher' : 'Institucionalni logotipi i izbor jezika'}>
          <img src={cambridgeLogo} alt="Cambridge International Education" />
          <img src="https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/07/ministarstvo_prosvete_logo_color_white.png" alt="Ministarstvo prosvete" />
          <a className="microlearning-advantage-programme-hero__language-switch" href={languageHref} aria-label={isEnglish ? 'Switch to Serbian' : 'Switch to English'}>
            <img src={languageFlag} alt={isEnglish ? 'Srpski' : 'English'} />
          </a>
        </div>
      </header>
      <div className="microlearning-advantage-programme-hero__inner">
        <div className="microlearning-advantage-programme-hero__content" aria-label="Uvod u landing">
          <h1 className="microlearning-advantage-programme-hero__title">
            Every mind learns <span className="microlearning-advantage-programme-hero__title-emphasis">differently</span> – that’s your advantage
          </h1>
          <div className="microlearning-advantage-programme-hero__copy">
            <p className="microlearning-advantage-programme-hero__message">{isEnglish ? 'International School turns the way ' : 'International School pretvara način na koji '}<span>{isEnglish ? 'your child learns into exceptional results.' : 'vaše dete uči u izuzetne rezultate.'}</span></p>
            <img
              className="microlearning-advantage-programme-hero__mobile-image"
              src="https://www.international-school.edu.rs/wp-content/uploads/2026/12/is-microlearning-img-hero-mob.png"
              alt=""
            />
          </div>
        </div>
        <div className="microlearning-advantage-programme-hero__form-panel" id="prijava">
          <LeadForm
            className="microlearning-advantage-programme-lead-form--hero"
            headerTitle={isEnglish ? 'APPLY NOW' : 'PRIJAVITE SE'}
            headerText={isEnglish ? 'Give your child the most modern education in the region.' : 'Obezbedite svom detetu najsavremenije obrazovanje u regionu.'}
          />
        </div>
      </div>
    </section>
  )
}
