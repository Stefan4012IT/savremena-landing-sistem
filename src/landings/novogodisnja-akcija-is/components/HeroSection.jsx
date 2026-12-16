import cambridgeLogo from '../../black-friday-is/assets/logos/cambridge-logo-white.png'
import { LeadForm } from './LeadForm'
import { useLandingData } from '../useLandingData'

function EventStrip({ hero, isEnglish, className = '' }) {
  return (
    <div className={`novogodisnja-akcija-is-event-strip ${className}`} aria-label={isEnglish ? 'Enrolment dates and offer' : 'Datumi upisa i ponuda'}>
      <div className="novogodisnja-akcija-is-event-strip__inner">
        <div className="novogodisnja-akcija-is-event-strip__content">
          <p className="novogodisnja-akcija-is-event-strip__date">
            <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <rect x="3.5" y="6" width="25" height="22" rx="1.5" />
              <path d="M9 3.5v5M23 3.5v5M4 12h24M9 17h2m4 0h2m4 0h2M9 22h2m4 0h2m4 0h2" />
            </svg>
            <span>{hero.eventDate}</span>
          </p>
          <p className="novogodisnja-akcija-is-event-strip__description">
            {hero.eventDescriptionStart}<strong>{hero.eventDescriptionEmphasis}</strong>
          </p>
        </div>
        <img
          className="novogodisnja-akcija-is-event-strip__logo"
          src="https://sr.international-school.edu.rs/wp-content/uploads/2026/11/seg_logo_2027_color-white-vertical.svg"
          alt="Savremena obrazovna grupa"
        />
      </div>
    </div>
  )
}

function renderCampaignParagraph(paragraph, isEnglish) {
  const emphasisPattern = isEnglish
    ? /(37%|only today|special enrolment terms)/g
    : /(37%|još samo danas|posebne uslove upisa\.)/g
  const emphasizedParts = new Set(isEnglish
    ? ['37%', 'only today', 'special enrolment terms']
    : ['37%', 'još samo danas', 'posebne uslove upisa.'])

  return paragraph.split(emphasisPattern).map((part, index) => (
    emphasizedParts.has(part)
      ? <strong key={`${part}-${index}`}>{part}</strong>
      : part
  ))
}

function renderTitle(text, highlight) {
  if (!highlight || !text.includes(highlight)) return text

  const [before, ...after] = text.split(highlight)

  return <>{before}<strong className="novogodisnja-akcija-is-hero__title-highlight">{highlight}</strong>{after.join(highlight)}</>
}

export function HeroSection() {
  const { hero, locale = 'sr' } = useLandingData()
  const isEnglish = locale === 'en'
  const homeHref = isEnglish ? '/en/novogodisnja-akcija-is' : '/novogodisnja-akcija-is'
  const languageHref = isEnglish ? '/novogodisnja-akcija-is' : '/en/novogodisnja-akcija-is'
  const languageFlag = isEnglish
    ? 'https://www.international-school.edu.rs/wp-content/uploads/2026/09/is_srb_flag.png'
    : 'https://www.international-school.edu.rs/wp-content/uploads/2026/09/is_eng_flag.png'

  return (
    <>
    <section
      className={`novogodisnja-akcija-is-hero${isEnglish ? ' novogodisnja-akcija-is-hero--en' : ''}`}
      data-hero-version="jos-nije-kasno-za-bolju-skolu"
    >
      <header className="novogodisnja-akcija-is-hero__header" aria-label={isEnglish ? 'Main navigation' : 'Glavna navigacija'}>
        <a className="novogodisnja-akcija-is-hero__logo" href={homeHref} aria-label={isEnglish ? 'Home' : 'Početna'}>
          <img src="https://sr.international-school.edu.rs/wp-content/uploads/2026/11/is_logo_2027_color-white.svg" alt="International School" />
        </a>
        <div className="novogodisnja-akcija-is-hero__institution-logos" aria-label={isEnglish ? 'Institutional logos and language switcher' : 'Institucionalni logotipi i izbor jezika'}>
          <img src={cambridgeLogo} alt="Cambridge International Education" />
          <img src="https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/07/ministarstvo_prosvete_logo_color_white.png" alt="Ministarstvo prosvete" />
          <a className="novogodisnja-akcija-is-hero__language-switch" href={languageHref} aria-label={isEnglish ? 'Switch to Serbian' : 'Switch to English'}>
            <img src={languageFlag} alt={isEnglish ? 'Srpski' : 'English'} />
          </a>
        </div>
      </header>
      <div className="novogodisnja-akcija-is-hero__inner">
        <div className="novogodisnja-akcija-is-hero__content" aria-label={isEnglish ? 'New Year offer for Cambridge education' : 'Ovo je investicija u internacionalnu budućnost vašeg deteta'}>
          <h1 className="novogodisnja-akcija-is-hero__title">
            {hero.titleLines.length === 1 && !hero.titleLines[0].emphasis
              ? renderTitle(hero.titleLines[0].text, hero.titleHighlight)
              : hero.titleLines.map(({ text, emphasis }, index) => (
                <span className="novogodisnja-akcija-is-hero__title-line" key={`${text}-${index}`}>
                  {emphasis ? <strong className="novogodisnja-akcija-is-hero__title-emphasis">{text}</strong> : text}
                </span>
              ))}
          </h1>
          {hero.subtitle ? <h3 className="novogodisnja-akcija-is-hero__subtitle">{hero.subtitle}</h3> : null}
          <div className="novogodisnja-akcija-is-hero__mobile-layer-wrap">
            <picture>
              <source media="(max-width: 1040px)" srcSet="https://www.international-school.edu.rs/wp-content/uploads/2026/12/is_novogodisnja_background_hero_img.png" />
              <img
                className="novogodisnja-akcija-is-hero__mobile-layer-image"
                src={isEnglish
                  ? 'https://www.international-school.edu.rs/wp-content/uploads/2026/11/is_jos_samo_danas_img_hero.png'
                  : 'https://www.international-school.edu.rs/wp-content/uploads/2026/11/is-black-friday-layer-hero-mob.png'}
                alt=""
              />
            </picture>
          </div>
          <div className="novogodisnja-akcija-is-hero__campaign-copy">
            {hero.copyParagraphs?.map((paragraph) => (
              <p key={paragraph}>{renderCampaignParagraph(paragraph, isEnglish)}</p>
            ))}
          </div>
        </div>
        <div className="novogodisnja-akcija-is-hero__form-panel" id="prijava">
          <LeadForm
            className="novogodisnja-akcija-is-lead-form--hero"
            headerTitle={isEnglish ? 'APPLY NOW' : 'PRIJAVITE SE'}
            headerText={isEnglish ? 'Give your child the most modern education in the region.' : 'Obezbedite svom detetu najsavremenije obrazovanje u regionu.'}
          />
        </div>
      </div>
      <img
        className="novogodisnja-akcija-is-hero__background-image"
        src="https://www.international-school.edu.rs/wp-content/uploads/2026/11/IS_landing_bf_hero.webp"
        alt=""
      />
      <EventStrip hero={hero} isEnglish={isEnglish} className="novogodisnja-akcija-is-event-strip--mobile" />
    </section>
    <EventStrip hero={hero} isEnglish={isEnglish} className="novogodisnja-akcija-is-event-strip--desktop" />
    </>
  )
}
