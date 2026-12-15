import { useLandingData } from '../useLandingData'

export function BlackFridayOfferSection() {
  const { schoolOverview } = useLandingData()

  if (!schoolOverview) return null

  return (
    <section className="novogodisnja-akcija-sos-sg-offer-strip">
      <div className="novogodisnja-akcija-sos-sg-offer-strip__inner">
        <div className="novogodisnja-akcija-sos-sg-offer-strip__top">
          <div className="novogodisnja-akcija-sos-sg-offer-strip__header">
            {schoolOverview.eyebrow ? (
              <p className="novogodisnja-akcija-sos-sg-offer-strip__eyebrow">{schoolOverview.eyebrow}</p>
            ) : null}
            <h2 className="novogodisnja-akcija-sos-sg-offer-strip__title">{schoolOverview.title}</h2>
            <p className="novogodisnja-akcija-sos-sg-offer-strip__intro">{schoolOverview.intro}</p>
          </div>
        </div>
        <div className="novogodisnja-akcija-sos-sg-offer-strip__schools">
          {schoolOverview.schools.slice(0, 1).map((school) => (
            <article className="novogodisnja-akcija-sos-sg-offer-strip__school" key={school.name}>
              <img src={school.logo} alt={school.name} />
              <h3>{school.title}</h3>
              <p>{school.text}</p>
            </article>
          ))}
          <div className="novogodisnja-akcija-sos-sg-offer-strip__visual">
            <img src={schoolOverview.imageUrl} alt="" />
          </div>
          {schoolOverview.schools.slice(1).map((school) => (
            <article className="novogodisnja-akcija-sos-sg-offer-strip__school" key={school.name}>
              <img src={school.logo} alt={school.name} />
              <h3>{school.title}</h3>
              <p>{school.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
