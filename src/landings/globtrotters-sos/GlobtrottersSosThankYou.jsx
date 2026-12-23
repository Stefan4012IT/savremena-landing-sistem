import { useEffect, useState } from 'react'

const logo = 'https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/11/sg_logo_2027_white-horizontal.svg'

function ActionIcon({ name }) {
  return <span className="globtrotters-sos__thank-you-button-icon material-symbols-rounded" aria-hidden="true">{name}</span>
}

export function GlobtrottersSosThankYou() {
  const [event, setEvent] = useState('')
  useEffect(() => setEvent(sessionStorage.getItem('globtrotters-sos-event') || ''), [])
  const isDramaFree = event.includes('DramaFree')
  const date = isDramaFree ? '16. decembra' : '9. decembra'
  const calendarDate = isDramaFree ? '20261216T160000Z/20261216T173000Z' : '20261209T160000Z/20261209T173000Z'
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Besplatno predavanje za roditelje | Savremena gimnazija')}&dates=${calendarDate}&location=${encodeURIComponent('Masarikova 5, Palata Beograd')}`
  const shareText = encodeURIComponent(`Prijavi se na besplatno predavanje za roditelje u Savremenoj gimnaziji, ${date} u 17h: https://iss.savremena.edu.rs/globtrotters`)
  return <main className="globtrotters-sos globtrotters-sos--thank-you">
    <section className="globtrotters-sos__thank-you">
      <img src={logo} alt="Savremena gimnazija" />
      <p className="globtrotters-sos__eyebrow">Besplatna edukacija za roditelje</p>
      <h1>Prijava je primljena. Vidimo se {date}!</h1>
      <div>
        <a className="globtrotters-sos__button" href={calendarUrl} target="_blank" rel="noreferrer"><ActionIcon name="calendar_month" />Dodaj u kalendar</a>
        <a className="globtrotters-sos__button" href="https://maps.google.com/?q=Masarikova+5,+Beograd" target="_blank" rel="noreferrer"><ActionIcon name="location_on" />Kako do nas</a>
        <a className="globtrotters-sos__button" href={`viber://forward?text=${shareText}`}><ActionIcon name="share" />Podeli na Viberu</a>
        <a className="globtrotters-sos__button" href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer"><ActionIcon name="share" />Podeli na WhatsApp-u</a>
      </div>
    </section>
  </main>
}
