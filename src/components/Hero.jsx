import house from '../config/house.js'
import { formatMoney } from '../utils/dates.js'
import Photo from './Photo.jsx'

export default function Hero() {
  const { pricing, details } = house
  const heroImage = house.images[0]

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">
            <span aria-hidden="true">📍</span> {house.location.area}
          </p>
          <h1 className="hero__title">{house.name}</h1>
          <p className="hero__tagline">{house.tagline}</p>
          <p className="hero__desc">{house.shortDescription}</p>

          <div className="hero__actions">
            <a href="#booking" className="btn btn--primary btn--lg">
              Check availability &amp; book
            </a>
            <a href="#gallery" className="btn btn--ghost btn--lg">
              View photos
            </a>
          </div>

          <ul className="hero__stats">
            <li>
              <strong>{details.guests}</strong>
              <span>guests</span>
            </li>
            <li>
              <strong>{details.bedrooms}</strong>
              <span>bedrooms</span>
            </li>
            {details.livingRooms ? (
              <li>
                <strong>{details.livingRooms}</strong>
                <span>living room{details.livingRooms > 1 ? 's' : ''}</span>
              </li>
            ) : null}
            <li>
              <strong>{details.bathrooms}</strong>
              <span>bathroom{details.bathrooms > 1 ? 's' : ''}</span>
            </li>
            {details.gym ? (
              <li>
                <strong>{details.gym}</strong>
                <span>gym{details.gym > 1 ? 's' : ''}</span>
              </li>
            ) : null}
            <li className="hero__stats-price">
              <strong>
                {pricing.pricePerNight == null
                  ? 'On request'
                  : formatMoney(pricing.pricePerNight, pricing.currency)}
              </strong>
              <span>{pricing.pricePerNight == null ? 'pricing' : 'per night'}</span>
            </li>
          </ul>
        </div>

        <div className="hero__media">
          <Photo
            src={heroImage.src}
            alt={heroImage.alt}
            caption={heroImage.caption}
            className="hero__photo"
          />
          <span className="hero__badge">Entire house · just for you</span>
        </div>
      </div>
    </section>
  )
}
