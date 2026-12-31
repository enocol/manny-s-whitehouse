import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import house from '../config/house.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/photos', label: 'Photos' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/about', label: 'About' },
  { to: '/location', label: 'Location' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile menu
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" onClick={close}>
          <span className="nav__brand-mark" aria-hidden="true">🏠</span>
          <span className="nav__brand-text">{house.name}</span>
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={close}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/book" className="btn btn--primary nav__cta" onClick={close}>
            Book a stay
          </Link>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
