import { useEffect, useRef, useState } from 'react'
import { useLandingData } from '../useLandingData'
import { TestimonialCard } from './TestimonialCard'

export function TestimonialsSection() {
  const { testimonials: section, testimonialCards = [] } = useLandingData()
  const [activeIndex, setActiveIndex] = useState(0)
  const trackRef = useRef(null)
  const slideRefs = useRef([])

  useEffect(() => {
    const track = trackRef.current
    const activeSlide = slideRefs.current[activeIndex]

    if (!track || !activeSlide) {
      return
    }

    track.scrollTo({ left: activeSlide.offsetLeft, behavior: 'smooth' })
  }, [activeIndex])

  if (!section?.title || !testimonialCards.length) {
    return null
  }

  return (
    <section className="globtrotters-sos-testimonials-section">
      <div className="globtrotters-sos-testimonials-section__inner">
        <header className="globtrotters-sos-testimonials-section__header">
          {section.eyebrow ? <p className="globtrotters-sos-testimonials-section__eyebrow">{section.eyebrow}</p> : null}
          <h2>{section.title}</h2>
          {section.text ? <p className="globtrotters-sos-testimonials-section__intro">{section.text}</p> : null}
        </header>
        <div className="globtrotters-sos-testimonials-carousel" aria-label="Testimonijali">
          <div className="globtrotters-sos-testimonials-carousel__track" ref={trackRef}>
            {testimonialCards.map((testimonial, index) => (
              <div
                className="globtrotters-sos-testimonials-carousel__slide"
                key={testimonial.title}
                ref={(element) => { slideRefs.current[index] = element }}
              >
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
          <div className="globtrotters-sos-testimonials-carousel__dots" aria-label="Navigacija testimonijala">
            {testimonialCards.map((testimonial, index) => (
              <button
                className={index === activeIndex ? 'globtrotters-sos-is-active' : ''}
                type="button"
                key={testimonial.title}
                onClick={() => setActiveIndex(index)}
                aria-label={`Prikaži testimonijal ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
