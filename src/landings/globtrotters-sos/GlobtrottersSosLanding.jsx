import { LandingDataProvider } from './LandingDataProvider'
import { PartnerLogosSection } from './components/PartnerLogosSection'
import { StatsSection } from './components/StatsSection'
import { BenefitsSection } from './components/BenefitsSection'
import { SpecialOfferSection } from './components/SpecialOfferSection'
import { EnrollmentCtaSection } from './components/EnrollmentCtaSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { EnrollmentHelpSection } from './components/EnrollmentHelpSection'
import { FooterSection } from './components/FooterSection'
import { useEffect, useRef, useState } from 'react'
import { LeadEventIdField } from '../../components/LeadEventIdField'
import { createLeadEventId, pushLeadSubmitToDataLayer } from '../../services/leadEventId'
import { submitLeadWebhook } from '../../services/leadWebhook'
import cambridgeLogo from '../black-friday-is/assets/logos/cambridge-logo-white.png'
import cambridgeLogoColor from '../novo-odeljenje/assets/cambridge-international-logo.webp'
import ministryLogoColor from '../novo-odeljenje/assets/ministarstvo-prosvete-logo.webp'
import { globtrottersSosLandingData } from './landingContent'

const sosLogo = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/12/SOS_horizontalni.svg'


function EventForm({ events, slug }) {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const formName = 'globtrotters'

  async function handleSubmit(formEvent) {
    formEvent.preventDefault()
    const form = formEvent.currentTarget
    const formData = new FormData(form)

    if (!formData.get('consent')) {
      setStatus('error')
      setMessage('Potrebna je saglasnost za organizaciju predavanja.')
      return
    }

    setStatus('submitting')
    setMessage('')

    try {
      // Each workshop registration needs its own ID so the Sheet can keep both entries.
      const submissionLeadEventId = createLeadEventId()

      await submitLeadWebhook({
        name: formData.get('name'),
        email: formData.get('email'),
        phoneNumber: formData.get('phone'),
        event: formData.get('event'),
        consent: Boolean(formData.get('consent')),
        segStudent: Boolean(formData.get('seg_student')),
        institution: 'sg',
        formName,
        landingSlug: slug,
        leadEventId: submissionLeadEventId,
        website: formData.get('website'),
        pageUrl: window.location.href,
      })
      pushLeadSubmitToDataLayer(submissionLeadEventId, { institution: 'sg', formName, landingSlug: slug })
      sessionStorage.setItem('globtrotters-sos-event', String(formData.get('event') || ''))
      window.location.assign('/globtrotters/hvala')
    } catch (error) {
      setStatus('error')
      setMessage(error.message || 'Prijava trenutno ne može da se pošalje. Pokušajte ponovo.')
    }
  }

  if (status === 'success') {
    return <div className="globtrotters-sos__form-success"><strong>Prijava je primljena.</strong><p>Potvrdu i informacije o predavanju poslali smo na vaš email.</p></div>
  }

  return (
    <form className="globtrotters-sos__form" onSubmit={handleSubmit} noValidate>
      <LeadEventIdField institution="sg" formName={formName} landingSlug={slug} />
      <input className="globtrotters-sos__honeypot" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <select name="event" aria-label="Izaberite predavanje" required defaultValue="">
        <option value="" disabled>Izaberite predavanje</option>
        {events.filter((event) => event.registrationOpen !== false).map((event) => <option value={event.title} key={event.id}>{event.title}</option>)}
      </select>
      <input name="name" placeholder="Ime i prezime" autoComplete="name" required />
      <input name="email" type="email" placeholder="E-mail" autoComplete="email" required />
      <input name="phone" type="tel" placeholder="Telefon (opciono, za SMS podsetnik)" autoComplete="tel" />
      <label className="globtrotters-sos__check"><input name="seg_student" type="checkbox" /><span>Moje dete je učenik jedne od škola Savremena Education Group.</span></label>
      <label className="globtrotters-sos__check"><input name="consent" type="checkbox" required /><span>Saglasan/na sam da Savremena gimnazija obrađuje moje podatke radi organizacije predavanja, slanja potvrde i podsetnika, u skladu sa <a href="https://www.savremena-gimnazija.edu.rs/privatnost-korisnika/" target="_blank" rel="noreferrer">Politikom privatnosti</a>.</span></label>
      {status === 'error' ? <p className="globtrotters-sos__form-error" role="alert">{message}</p> : null}
      <button type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Slanje...' : 'Prijavite se besplatno'}</button>
      <small>Prijava traje manje od minuta. Potvrdu dobijate na email.</small>
    </form>
  )
}

function EventSection({ event, index }) {
  const detailLabels = ['Datum', 'Vreme', 'Lokacija', 'Trajanje']

  return (
    <section className={`globtrotters-sos__event globtrotters-sos__event--${index % 2 ? 'sand' : 'white'}${event.registrationOpen === false ? ' globtrotters-sos__event--closed' : ''}`} id={event.id}>
      {event.registrationOpen === false ? <span className="globtrotters-sos__event-status" aria-label="Predavanje je završeno">Završeno</span> : null}
      <div className="globtrotters-sos__container">
        <div className="globtrotters-sos__event-copy">
          <p className="globtrotters-sos__eyebrow">{event.label}</p>
          <h2>{event.title}</h2>
          {event.subtitle ? <p className="globtrotters-sos__subtitle">{event.subtitle}</p> : null}
          <p>{event.text}</p>
          <h3>Šta ćete saznati</h3>
          <ul>{event.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="globtrotters-sos__details">
            {event.details.map((detail, detailIndex) => (
              <span key={detail}>
                <strong>{detailLabels[detailIndex]}</strong>
                {detail}
              </span>
            ))}
          </div>
          <div className="globtrotters-sos__speaker">
            <img src={event.imageUrl} alt="" />
            <div className="globtrotters-sos__speaker-summary"><p className="globtrotters-sos__speaker-name">{event.speaker}</p><p>{event.role}</p></div>
            <p className="globtrotters-sos__speaker-bio">{event.bio}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function RegistrationPanel({ events, slug }) {
  const panelRef = useRef(null)
  const cardRef = useRef(null)
  const [isAtBottom, setIsAtBottom] = useState(false)

  useEffect(() => {
    const updateStickyState = () => {
      if (window.innerWidth <= 860 || !panelRef.current || !cardRef.current) {
        setIsAtBottom(false)
        return
      }

      const panelBottom = panelRef.current.getBoundingClientRect().bottom
      const stickyBottom = 24 + cardRef.current.offsetHeight
      const nextIsAtBottom = panelBottom <= stickyBottom + 1

      setIsAtBottom((current) => current === nextIsAtBottom ? current : nextIsAtBottom)
    }

    updateStickyState()
    window.addEventListener('scroll', updateStickyState, { passive: true })
    window.addEventListener('resize', updateStickyState)

    return () => {
      window.removeEventListener('scroll', updateStickyState)
      window.removeEventListener('resize', updateStickyState)
    }
  }, [])

  return (
    <aside ref={panelRef} id="prijava" className="globtrotters-sos__registration-panel" aria-label="Prijava za besplatna predavanja">
      <div ref={cardRef} className={`globtrotters-sos__registration-sticky${isAtBottom ? ' globtrotters-sos__registration-sticky--at-bottom' : ''}`}>
        <p className="globtrotters-sos__form-label">Besplatna prijava</p>
        <h2>Rezervišite svoje mesto</h2>
        <p>Izaberite predavanje i prijavite se u manje od jednog minuta.</p>
        <EventForm events={events} slug={slug} />
      </div>
    </aside>
  )
}

export function GlobtrottersSosLanding({ data = globtrottersSosLandingData }) {
  const { hero, events, slug } = data
  const [hideMobileSticky, setHideMobileSticky] = useState(false)

  function handleFinalCtaClick(event) {
    if (window.innerWidth >= 992) return

    event.preventDefault()
    document.getElementById('prijava')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const updateMobileSticky = () => {
      if (window.innerWidth > 640) {
        setHideMobileSticky(false)
        return
      }

      const pageBottom = window.scrollY + window.innerHeight
      const isAtPageBottom = pageBottom >= document.documentElement.scrollHeight - 72
      setHideMobileSticky((current) => current === isAtPageBottom ? current : isAtPageBottom)
    }

    updateMobileSticky()
    window.addEventListener('scroll', updateMobileSticky, { passive: true })
    window.addEventListener('resize', updateMobileSticky)

    return () => {
      window.removeEventListener('scroll', updateMobileSticky)
      window.removeEventListener('resize', updateMobileSticky)
    }
  }, [])

  return (
    <LandingDataProvider value={data}>
    <main className="globtrotters-sos landing--globtrotters-sos">
      <section className="globtrotters-sos__hero">
        <div className="globtrotters-sos__hero-image" style={{ backgroundImage: `url(${hero.imageUrl})` }} aria-hidden="true" />
        <header className="globtrotters-sos__header">
          <a href="https://www.savremena-osnovna.edu.rs" aria-label="Savremena osnovna škola"><img src={sosLogo} alt="Savremena osnovna škola" /></a>
          <div className="globtrotters-sos__credentials" aria-label="Akreditacije">
            <img className="globtrotters-sos__credential-logo globtrotters-sos__credential-logo--white" src={cambridgeLogo} alt="Cambridge International Education" />
            <img className="globtrotters-sos__credential-logo globtrotters-sos__credential-logo--white" src="https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/07/ministarstvo_prosvete_logo_color_white.png" alt="Ministarstvo prosvete" />
            <img className="globtrotters-sos__credential-logo globtrotters-sos__credential-logo--color" src={cambridgeLogoColor} alt="" aria-hidden="true" />
            <img className="globtrotters-sos__credential-logo globtrotters-sos__credential-logo--color" src={ministryLogoColor} alt="" aria-hidden="true" />
          </div>
        </header>
        <div className="globtrotters-sos__container globtrotters-sos__hero-inner">
          <div className="globtrotters-sos__hero-copy">
            <p className="globtrotters-sos__eyebrow">{hero.label}</p>
            <h1>{hero.title}</h1>
            <p className="globtrotters-sos__lead">{hero.text}</p>
            <p className="globtrotters-sos__event-line">{hero.event}</p>
            <a className="globtrotters-sos__button" href={`#${events[0].id}`}>Prijavite se besplatno</a>
          </div>
        </div>
        <img className="globtrotters-sos__hero-mobile-image" src="https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/edukacija_za_roditelje_hero_img_mob.png" alt="" />
      </section>
      <div className="globtrotters-sos__program-area">
        <div className="globtrotters-sos__program-main">
          {events.map((event, index) => <EventSection event={event} index={index} key={event.id} />)}
          <section className="globtrotters-sos__why">
            <div className="globtrotters-sos__container globtrotters-sos__why-grid">
              <div><p className="globtrotters-sos__eyebrow">Podrška bez obaveze</p><h2>Podrška mladima podrazumeva i podršku roditeljima.</h2><p>Odrastanje donosi izazove za celu porodicu. Zato Savremena gimnazija otvara prostor za razgovor o važnim temama adolescencije i okuplja stručnjake koji roditeljima mogu da pruže znanje, razumevanje i praktičnu podršku.</p><p>Naši edukativni programi otvoreni su za sve roditelje, bez obzira na to koju školu njihova deca pohađaju. Predavanja su besplatna i bez ikakve obaveze upisa.</p><a href="https://www.savremena-gimnazija.edu.rs">Saznajte više o Savremenoj gimnaziji</a></div>
            </div>
          </section>
        </div>
        <RegistrationPanel events={events} slug={slug} />
      </div>
      <section className="globtrotters-sos__final"><div className="globtrotters-sos__container"><h2>Zajedno kroz izazove adolescencije.</h2><p>Informišite se, učite i pronađite podršku za izazove savremenog roditeljstva.</p><a className="globtrotters-sos__button globtrotters-sos__button--light" href={`#${events[0].id}`} onClick={handleFinalCtaClick}>Prijavite se besplatno</a></div></section>
      <PartnerLogosSection />
      <StatsSection />
      <BenefitsSection />
      <SpecialOfferSection />
      <EnrollmentCtaSection />
      <TestimonialsSection />
      <EnrollmentHelpSection />
      <FooterSection />
      <a className={`globtrotters-sos__sticky${hideMobileSticky ? ' globtrotters-sos__sticky--hidden' : ''}`} href="#prijava">Prijavite se besplatno</a>
    </main>
    </LandingDataProvider>
  )
}
