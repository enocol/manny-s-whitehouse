import house from '../config/house.js'

export default function Location() {
  const { location } = house

  return (
    <section className="section section--tint location" id="location">
      <div className="container">
        <div className="section__head reveal reveal--left">
          <h2 className="section__title">Where you'll be</h2>
          <p className="section__subtitle">
            {location.area} · {location.region}
          </p>
        </div>

        <div className="location__inner">
          <div className="location__map reveal reveal--left">
            {location.mapUrl ? (
              <iframe
                title="Map"
                src={location.mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : location.image ? (
              <figure className="location__photo">
                <img src={location.image} alt={location.imageCaption || location.area} loading="lazy" />
                {location.imageCaption && <figcaption>{location.imageCaption}</figcaption>}
              </figure>
            ) : (
              <div className="location__map-placeholder" role="img" aria-label="Map coming soon">
                <span aria-hidden="true">🗺️</span>
                <p>Map pin coming soon</p>
                <small>{location.area}</small>
              </div>
            )}
          </div>

          <div className="location__note reveal reveal--right" style={{ '--reveal-delay': '120ms' }}>
            <h3>The neighbourhood</h3>
            <p>{location.note}</p>
            <p className="location__pending">
              The precise address and directions will be added here, and are shared with
              guests once a booking is confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
