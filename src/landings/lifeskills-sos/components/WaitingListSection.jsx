import { useLandingData } from '../useLandingData'

export function WaitingListSection() {
  const { introSection } = useLandingData()

  if (!introSection) {
    return null
  }

  return (
    <section className="lifeskills-sos-waiting-list">
      <div className="landing-container lifeskills-sos-waiting-list__grid">
        <div className="lifeskills-sos-waiting-list__content">
          <h2 className="lifeskills-sos-waiting-list__title">{introSection.title}</h2>
          {introSection.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="lifeskills-sos-waiting-list__available-link">Popunite prijavu na vreme <a href="#prijava-lifeskills">ovde.</a></p>
        </div>
        <div className="lifeskills-sos-waiting-list__image">
          <img
            src="https://www.savremena-osnovna.edu.rs/wp-content/uploads/2026/07/malo-mesta-waiting-list_img_1.jpg"
            alt="Učenici Savremene osnovne škole"
          />
        </div>
      </div>
    </section>
  )
}
