import { useState } from 'react'

export function TestimonialCard({
  title,
  text,
  author,
  role,
  initials,
  avatarImageUrl,
  videoImageUrl,
  videoEmbedUrl,
  locale = 'sr',
  variant = 'text',
}) {
  const isVideo = variant === 'video'
  const [isPlaying, setIsPlaying] = useState(false)
  const autoplayUrl = videoEmbedUrl
    ? `${videoEmbedUrl}${videoEmbedUrl.includes('?') ? '&' : '?'}autoplay=1`
    : ''

  return (
    <article className={`microlearning-advantage-programme-testimonial-card microlearning-advantage-programme-testimonial-card--${variant}`}>
      <div className="microlearning-advantage-programme-testimonial-card__body">
        <h3>{title}</h3>
        {isVideo ? (
          <div className="microlearning-advantage-programme-testimonial-card__video" aria-label={`${locale === 'en' ? 'Video testimonial' : 'Video testimonijal'}: ${title}`}>
            {isPlaying && autoplayUrl ? (
              <iframe
                className="microlearning-advantage-programme-testimonial-card__video-embed"
                src={autoplayUrl}
                title={`Video testimonijal: ${title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <>
                {videoImageUrl ? (
                  <img className="microlearning-advantage-programme-testimonial-card__video-image" src={videoImageUrl} alt="" />
                ) : (
                  <span className="microlearning-advantage-programme-testimonial-card__video-person">{author}</span>
                )}
                <button
                  className="microlearning-advantage-programme-testimonial-card__play"
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`${locale === 'en' ? 'Play video testimonial' : 'Pusti video testimonijal'}: ${title}`}
                >
                  <svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">
                    <polygon points="38,28 38,72 72,50" />
                  </svg>
                </button>
              </>
            )}
          </div>
        ) : (
          <p>{text}</p>
        )}
      </div>
      <footer className="microlearning-advantage-programme-testimonial-card__footer">
        {!isVideo ? (
          <div className="microlearning-advantage-programme-testimonial-card__avatar" aria-hidden="true">
            {avatarImageUrl ? <img src={avatarImageUrl} alt="" /> : <span>{initials}</span>}
          </div>
        ) : null}
        <div>
          <strong>{author}</strong>
          <span>{role}</span>
        </div>
      </footer>
    </article>
  )
}
