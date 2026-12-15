export function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="novogodisnja-akcija-is-section-header">
      {eyebrow ? <p className="novogodisnja-akcija-is-section-header__eyebrow">{eyebrow}</p> : null}
      <h2 className="novogodisnja-akcija-is-section-header__title">{title}</h2>
      {text ? <p className="novogodisnja-akcija-is-section-header__text">{text}</p> : null}
    </div>
  )
}
