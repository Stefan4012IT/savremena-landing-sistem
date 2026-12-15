import { useLandingData } from '../useLandingData'

export function ContactWidget() {
  const { locale = 'sr' } = useLandingData()
  const isEnglish = locale === 'en'

  return (
    <aside className="novogodisnja-akcija-is-contact-widget">
      <div className="novogodisnja-akcija-is-contact-widget__anchor">
        <a className="novogodisnja-akcija-is-contact-widget__promo-box" href="#prijava-dole" aria-label={isEnglish ? 'Apply using the lower form' : 'Prijavite se putem donje forme'}>
          <span className="novogodisnja-akcija-is-contact-widget__visual">
            <strong>-37%</strong>
            <span><b>{isEnglish ? 'until 5 January' : 'do 5. januara'}</b></span>
          </span>
          <span className="novogodisnja-akcija-is-contact-widget__label">{isEnglish ? 'Apply now' : 'Prijavite se'}</span>
        </a>
      </div>
    </aside>
  )
}
