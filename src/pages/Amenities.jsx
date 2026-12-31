import house from '../config/house.js'

// Simple emoji icons keyed by the `icon` value in the config.
const ICONS = {
  wifi: '📶',
  water: '🚰',
  power: '💡',
  kitchen: '🍳',
  bath: '🛁',
  bed: '🛏️',
  parking: '🅿️',
  security: '🔒',
  tv: '📺',
  backup: '🔋',
}

export default function Amenities() {
  const { details, amenities } = house

  return (
    <section className="section section--tint amenities" id="amenities">
      <div className="container">
        <div className="section__head reveal reveal--left">
          <h2 className="section__title">What this place offers</h2>
          <p className="section__subtitle">
            {details.type} · up to {details.guests} guests ·{' '}
            {details.bedrooms} {details.ensuite ? 'en-suite ' : ''}bedrooms ·{' '}
            {details.beds} beds · {details.extraToilets} extra toilets
          </p>
        </div>

        <ul className="amenities__grid">
          {amenities.map((a, i) => (
            <li
              key={a.label}
              className={`amenities__item reveal ${
                i % 2 === 0 ? 'reveal--left' : 'reveal--right'
              }`}
              style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
            >
              <span className="amenities__icon" aria-hidden="true">
                {ICONS[a.icon] || '✔️'}
              </span>
              <span>{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
