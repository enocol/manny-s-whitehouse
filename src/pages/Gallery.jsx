import { useState } from 'react'
import house from '../config/house.js'
import Photo from '../components/Photo.jsx'
import ImageViewer from '../components/ImageViewer.jsx'

export default function Gallery() {
  const [active, setActive] = useState(null) // index of image open in the viewer

  const images = house.images
  const count = images.length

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

      {active !== null ? (
        <ImageViewer
          src={images[active].src}
          alt={images[active].alt}
          caption={images[active].caption}
          counter={`${active + 1} / ${count}`}
          onClose={() => setActive(null)}
          onPrev={() => setActive((i) => (i - 1 + count) % count)}
          onNext={() => setActive((i) => (i + 1) % count)}
        />
      ) : null}
    </section>
  )
}
