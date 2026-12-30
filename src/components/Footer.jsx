import house from '../config/house.js'

export default function Footer() {
  const { contact } = house
  const year = new Date().getFullYear()
  const waDigits = (contact.whatsapp || '').replace(/[^\d]/g, '')

  return (
    <footer className="footer" id="contact">
      <div className="container footer__inner">
        <div className="footer__brand">
          <h3>
            <span aria-hidden="true">🏠</span> {house.name}
          </h3>
          <p>{house.tagline}</p>
        </div>

        <div className="footer__contact">
          <h4>Get in touch</h4>
          <ul>
            <li>
              <span aria-hidden="true">📞</span>{' '}
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            </li>
            {waDigits && (
              <li>
                <span aria-hidden="true">💬</span>{' '}
                <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <span aria-hidden="true">✉️</span>{' '}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
        </div>

        <div className="footer__cta">
          <a href="#booking" className="btn btn--primary">
            Book your stay
          </a>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container">
          <small>
            © {year} {house.name} · {house.location.area}, Cameroon
          </small>
        </div>
      </div>
    </footer>
  )
}
