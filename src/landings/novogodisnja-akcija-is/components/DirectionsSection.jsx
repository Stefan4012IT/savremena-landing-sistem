import { directions } from '../baseDataContent'
import { useLandingData } from '../useLandingData'
import { InfoCard } from './InfoCard'
import { SectionHeader } from './SectionHeader'

export function DirectionsSection() {
  const { directions: section, directionCards = directions } = useLandingData()
  const gridClassName = directionCards.length > 3
    ? 'novogodisnja-akcija-is-card-grid novogodisnja-akcija-is-directions-section__grid'
    : 'novogodisnja-akcija-is-card-grid novogodisnja-akcija-is-card-grid--three'

  return (
    <section className="novogodisnja-akcija-is-landing-section novogodisnja-akcija-is-directions-section">
      <div className="novogodisnja-akcija-is-landing-container">
        <SectionHeader
          eyebrow={section.eyebrow}
          title={section.title}
          text={section.text}
        />
        <div className={gridClassName}>
          {directionCards.map((direction) => (
            <InfoCard key={direction.title} className="novogodisnja-akcija-is-info-card--direction" withProfileImage {...direction} />
          ))}
        </div>
      </div>
    </section>
  )
}
