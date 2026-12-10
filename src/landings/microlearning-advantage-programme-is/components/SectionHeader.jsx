export function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="microlearning-advantage-programme-section-header">
      {eyebrow ? <p className="microlearning-advantage-programme-section-header__eyebrow">{eyebrow}</p> : null}
      <h2 className="microlearning-advantage-programme-section-header__title">{title}</h2>
      {text ? <p className="microlearning-advantage-programme-section-header__text">{text}</p> : null}
    </div>
  )
}
