import { useCallback, useEffect, useRef, useState } from 'react'
import Photo from './Photo.jsx'
import ImageViewer from './ImageViewer.jsx'

// A horizontal-only, swipeable image carousel used for the hero.
// Each slide takes the exact size/format of the original hero photo
// (4:3, rounded, shadow — see `.hero__photo` in index.css). It scrolls only
// left/right: native swipe on touch, prev/next buttons, dots and arrow keys.
// Tapping a slide opens it full screen (zoom + pan) via ImageViewer.
export default function HeroCarousel({ images, badge }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [viewer, setViewer] = useState(null) // index shown full screen, or null
  const count = images.length

  // Jump to a slide (wraps around at the ends).
  const goTo = useCallback(
    (i) => {
      const track = trackRef.current
      if (!track) return
      const next = ((i % count) + count) % count
      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
    },
    [count]
  )

  // Keep the active dot in sync with manual swiping/scrolling.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth)
        setIndex(Math.max(0, Math.min(count - 1, i)))
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [count])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(index - 1)
    }
  }

  // A single image needs no carousel chrome.
  if (count <= 1) {
    const only = images[0]
    return (
      <div className="hero__media-frame">
        <button
          type="button"
          className="carousel__zoom-btn"
          onClick={() => setViewer(0)}
          aria-label={`View ${only?.caption || 'photo'} full screen`}
        >
          <Photo src={only?.src} alt={only?.alt} caption={only?.caption} className="hero__photo" />
        </button>
        {badge ? <span className="hero__badge">{badge}</span> : null}
        {viewer !== null && only ? (
          <ImageViewer src={only.src} alt={only.alt} caption={only.caption} onClose={() => setViewer(null)} />
        ) : null}
      </div>
    )
  }

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="House photos"
      onKeyDown={onKeyDown}
    >
      <div className="carousel__track" ref={trackRef}>
        {images.map((img, i) => (
          <div
            className="carousel__slide"
            key={img.id ?? i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i === index ? undefined : true}
          >
            <button
              type="button"
              className="carousel__zoom-btn"
              onClick={() => setViewer(i)}
              aria-label={`View ${img.caption || 'photo'} full screen`}
            >
              <Photo src={img.src} alt={img.alt} caption={img.caption} className="hero__photo" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="carousel__btn carousel__btn--prev"
        aria-label="Previous photo"
        onClick={() => goTo(index - 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        className="carousel__btn carousel__btn--next"
        aria-label="Next photo"
        onClick={() => goTo(index + 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="carousel__dots" role="tablist" aria-label="Choose photo">
        {images.map((img, i) => (
          <button
            type="button"
            key={img.id ?? i}
            className={`carousel__dot${i === index ? ' is-active' : ''}`}
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {badge ? <span className="hero__badge">{badge}</span> : null}

      {viewer !== null ? (
        <ImageViewer
          src={images[viewer].src}
          alt={images[viewer].alt}
          caption={images[viewer].caption}
          counter={`${viewer + 1} / ${count}`}
          onClose={() => setViewer(null)}
          onPrev={() => setViewer((i) => (i - 1 + count) % count)}
          onNext={() => setViewer((i) => (i + 1) % count)}
        />
      ) : null}
    </div>
  )
}
