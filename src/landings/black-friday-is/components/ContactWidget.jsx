import { useLandingData } from '../useLandingData'

export function ContactWidget() {
  const { locale = 'sr' } = useLandingData()
  const isEnglish = locale === 'en'

  return (
    <aside className="black-friday-is-contact-widget">
      <div className="black-friday-is-contact-widget__anchor">
        <a className="black-friday-is-contact-widget__promo-box" href="#prijava-dole" aria-label={isEnglish ? 'Apply using the lower form' : 'Prijavite se putem donje forme'}>
          <span className="black-friday-is-contact-widget__visual">
            <strong>-38%</strong>
            <span><b>{isEnglish ? 'only today' : 'još samo danas'}</b></span>
          </span>
          <span className="black-friday-is-contact-widget__label">{isEnglish ? 'Apply now' : 'Prijavite se'}</span>
        </a>
      </div>
    </aside>
  )
}
