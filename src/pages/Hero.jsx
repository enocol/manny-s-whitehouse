import { Link } from 'react-router-dom'
import house from '../config/house.js'
import { formatMoney } from '../utils/dates.js'
import HeroCarousel from '../components/HeroCarousel.jsx'

export default function Hero() {
  const { pricing, details } = house
  // The hero carousel = the main hero image (first gallery photo) followed by
  // the hero-only photos from config.heroImages (which are NOT in the gallery).
  const carouselImages = [house.images[0], ...(house.heroImages || [])]

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__text reveal reveal--left">
          <p className="hero__eyebrow">
            <span aria-hidden="true">📍</span> {house.location.area}
          </p>
          <h1 className="hero__title">{house.name}</h1>
          <p className="hero__tagline">{house.tagline}</p>
          <p className="hero__desc">{house.shortDescription}</p>

          <div className="hero__actions">
            <Link to="/book" className="btn btn--primary btn--lg">
              Check availability &amp; book
            </Link>
            <Link to="/photos" className="btn btn--ghost btn--lg">
              View photos
            </Link>
          </div>

          <ul className="hero__stats">
            <li>
              <strong>{details.guests}</strong>
              <span>guests</span>
            </li>
            <li>
              <strong>{details.bedrooms}</strong>
              <span>
                {details.ensuite ? 'en-suite ' : ''}bedroom
                {details.bedrooms > 1 ? 's' : ''}
              </span>
            </li>
            {details.livingRooms ? (
              <li>
                <strong>{details.livingRooms}</strong>
                <span>living room{details.livingRooms > 1 ? 's' : ''}</span>
              </li>
            ) : null}
            {details.extraToilets ? (
              <li>
                <strong>{details.extraToilets}</strong>
                <span>extra toilet{details.extraToilets > 1 ? 's' : ''}</span>
              </li>
            ) : null}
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

        <div className="hero__media reveal reveal--right" style={{ '--reveal-delay': '140ms' }}>
          <HeroCarousel images={carouselImages} badge="Entire house · just for you" />
        </div>
      </div>
    </section>
  )
}
