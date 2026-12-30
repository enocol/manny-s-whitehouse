import { useEffect, useState } from 'react'
import house from '../config/house.js'

const links = [
  { href: '#gallery', label: 'Photos' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#about', label: 'About' },
  { href: '#location', label: 'Location' },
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
        <a href="#top" className="nav__brand" onClick={close}>
          <span className="nav__brand-mark" aria-hidden="true">🏠</span>
          <span className="nav__brand-text">{house.name}</span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#booking" className="btn btn--primary nav__cta" onClick={close}>
            Book a stay
          </a>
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
