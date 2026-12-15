import { useLandingData } from '../useLandingData'

function renderOfferText(text, isEnglish) {
  const highlights = isEnglish ? /^(37%|only today)$/ : /^(37%|još samo danas!)$/
  const parts = text.split(isEnglish ? /(37%|only today)/g : /(37%|još samo danas!)/g)

  return parts.map((part, index) => (highlights.test(part) ? <strong key={`${part}-${index}`}>{part}</strong> : part))
}

export function SpecialOfferSection() {
  const { specialOffer, locale = 'sr' } = useLandingData()

  return (
    <section className="novogodisnja-akcija-is-landing-section novogodisnja-akcija-is-special-offer">
      <div className="novogodisnja-akcija-is-landing-container novogodisnja-akcija-is-special-offer__box">
        <div className="novogodisnja-akcija-is-special-offer__content">
          {specialOffer.eyebrow ? <p className="novogodisnja-akcija-is-special-offer__eyebrow">{specialOffer.eyebrow}</p> : null}
          <h2>{specialOffer.title}</h2>
          {specialOffer.text ? <p className="novogodisnja-akcija-is-special-offer__text">{renderOfferText(specialOffer.text, locale === 'en')}</p> : null}
        </div>
        <a className="novogodisnja-akcija-is-landing-link novogodisnja-akcija-is-landing-link--light" href="#prijava-dole">
          {locale === 'en' ? 'Apply now' : 'Prijavite se'}
        </a>
      </div>
    </section>
  )
}
