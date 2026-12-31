import { useEffect, useState } from 'react'
import house from '../config/house.js'
import Photo from '../components/Photo.jsx'

export default function Gallery() {
  const [active, setActive] = useState(null) // index of image open in lightbox

  const images = house.images
  const hasLightbox = active !== null

  useEffect(() => {
    if (!hasLightbox) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + images.length) % images.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [hasLightbox, images.length])

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="section__head reveal reveal--left">
          <h2 className="section__title">Take a look around</h2>
          <p className="section__subtitle">
            A look inside and around the house — tap any photo to see it larger.
          </p>
        </div>

        <div className="gallery__grid">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              className={`gallery__item reveal ${
                i % 2 === 0 ? 'reveal--left' : 'reveal--right'
              } ${i === 0 ? 'gallery__item--big' : ''}`}
              style={{ '--reveal-delay': `${(i % 3) * 90}ms` }}
              onClick={() => setActive(i)}
              aria-label={`Open ${img.caption || img.alt || 'photo'}`}
            >
              <Photo src={img.src} alt={img.alt} caption={img.caption} />
            </button>
          ))}
        </div>
      </div>

      {hasLightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              setActive((i) => (i - 1 + images.length) % images.length)
            }}
          >
            ‹
          </button>
          <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
            <Photo
              src={images[active].src}
              alt={images[active].alt}
              caption={images[active].caption}
              className="lightbox__photo"
            />
            <p className="lightbox__caption">
              {images[active].caption} · {active + 1} / {images.length}
            </p>
          </div>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              setActive((i) => (i + 1) % images.length)
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
