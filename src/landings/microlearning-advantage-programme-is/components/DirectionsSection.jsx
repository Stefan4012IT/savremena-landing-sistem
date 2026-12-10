import { directions } from '../baseDataContent'
import { useLandingData } from '../useLandingData'
import { InfoCard } from './InfoCard'
import { SectionHeader } from './SectionHeader'

export function DirectionsSection() {
  const { directions: section, directionCards = directions } = useLandingData()
  const gridClassName = directionCards.length > 3
    ? 'microlearning-advantage-programme-card-grid microlearning-advantage-programme-directions-section__grid'
    : 'microlearning-advantage-programme-card-grid microlearning-advantage-programme-card-grid--three'

  return (
    <section className="microlearning-advantage-programme-landing-section microlearning-advantage-programme-directions-section">
      <div className="microlearning-advantage-programme-landing-container">
        <SectionHeader
          eyebrow={section.eyebrow}
          title={section.title}
          text={section.text}
        />
        <div className={gridClassName}>
          {directionCards.map((direction) => (
            <InfoCard key={direction.title} className="microlearning-advantage-programme-info-card--direction" withProfileImage {...direction} />
          ))}
        </div>
      </div>
    </section>
  )
}
