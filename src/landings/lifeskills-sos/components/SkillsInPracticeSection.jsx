import { useLandingData } from '../useLandingData'

export function SkillsInPracticeSection() {
  const { skillsInPractice } = useLandingData()

  if (!skillsInPractice) return null

  return (
    <section className="lifeskills-sos-skills-practice">
      <div className="lifeskills-sos-skills-practice__inner">
        <header className="lifeskills-sos-skills-practice__heading">
          <p>{skillsInPractice.eyebrow}</p>
          <h2>{skillsInPractice.title}</h2>
          <div>
            {skillsInPractice.paragraphs.map((paragraph) => (
              <p key={paragraph.text}>
                {paragraph.emphasis ? <><strong>{paragraph.emphasis}</strong>{paragraph.text}</> : paragraph.text}
              </p>
            ))}
          </div>
        </header>

        <div className="lifeskills-sos-skills-practice__grid">
          {skillsInPractice.items.map((item, index) => (
            <article className="lifeskills-sos-skills-practice__card" key={item.category}>
              <div className="lifeskills-sos-skills-practice__visual" aria-hidden="true">
                <img src={item.imageUrl} alt="" loading="lazy" />
              </div>
              <div className="lifeskills-sos-skills-practice__copy">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href={item.href} target="_blank" rel="noreferrer">{item.linkLabel}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
