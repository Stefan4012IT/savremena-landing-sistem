export function InfoCard({ title, tag, details, text, imageUrl, withProfileImage = false, className = '' }) {
  const cardClassName = ['microlearning-advantage-programme-info-card', className].filter(Boolean).join(' ')

  return (
    <article className={cardClassName}>
      <div className="microlearning-advantage-programme-info-card__header">
        {withProfileImage ? (
          <div className="microlearning-advantage-programme-info-card__profile" aria-hidden="true">
            {imageUrl ? <img src={imageUrl} alt="" /> : <span>{title.charAt(0)}</span>}
          </div>
        ) : null}
        <div className="microlearning-advantage-programme-info-card__heading">
          <h3 className="microlearning-advantage-programme-info-card__title">{title}</h3>
          {tag ? <p className="microlearning-advantage-programme-info-card__tag">{tag}</p> : null}
          {details ? <p className="microlearning-advantage-programme-info-card__details">{details}</p> : null}
        </div>
      </div>
      <p className="microlearning-advantage-programme-info-card__text">{text}</p>
    </article>
  )
}
