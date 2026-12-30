import house from '../config/house.js'
import { formatDate, formatMoney } from '../utils/dates.js'

export default function BookingConfirmation({ booking, onReset }) {
  const { reference, range, nights, total, guest, methodKey } = booking
  const currency = house.pricing.currency

  const methodLabel = house.payment?.[methodKey]?.label || methodKey

  const nextSteps = {
    cash: `Hold your dates and pay ${formatMoney(total, currency)} in cash on arrival.`,
    mtnMomo: `Pay ${formatMoney(total, currency)} by MTN MoMo — then we confirm your stay.`,
    orangeMoney: `Pay ${formatMoney(total, currency)} by Orange Money — then we confirm your stay.`,
  }

  const phoneDigits = (house.contact.phone || '').replace(/[^\d+]/g, '')
  const waDigits = (house.contact.whatsapp || '').replace(/[^\d]/g, '')

  // Everything the owner needs, since there is no backend recording this yet.
  const waMessage =
    `Hello! I'd like to book ${house.name}.\n` +
    `Reference: ${reference}\n` +
    `Name: ${guest.name}\n` +
    `Dates: ${formatDate(range.from)} → ${formatDate(range.to)} (${nights} night${
      nights > 1 ? 's' : ''
    })\n` +
    `Guests: ${guest.guests}\n` +
    `Total: ${formatMoney(total, currency)}\n` +
    `Payment: ${methodLabel}` +
    (guest.notes ? `\nNotes: ${guest.notes}` : '')

  return (
    <div className="confirm">
      <div className="confirm__badge" aria-hidden="true">
        ✓
      </div>
      <h3 className="confirm__title">Booking request ready!</h3>
      <p className="confirm__lead">
        Thank you, {guest.name.split(' ')[0] || 'there'}. Here are your details — now{' '}
        <strong>send them to the owner</strong> using the buttons below to lock in your stay.
      </p>

      <dl className="confirm__grid">
        <div>
          <dt>Reference</dt>
          <dd>{reference}</dd>
        </div>
        <div>
          <dt>Check-in</dt>
          <dd>{formatDate(range.from)}</dd>
        </div>
        <div>
          <dt>Check-out</dt>
          <dd>{formatDate(range.to)}</dd>
        </div>
        <div>
          <dt>Nights</dt>
          <dd>{nights}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>{guest.guests}</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>{formatMoney(total, currency)}</dd>
        </div>
      </dl>

      <p className="confirm__next">{nextSteps[methodKey]}</p>

      <div className="confirm__help">
        <p>Send your request to confirm — it isn't reserved until the owner replies:</p>
        <div className="confirm__actions">
          {waDigits && (
            <a
              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              💬 Send on WhatsApp
            </a>
          )}
          {phoneDigits && (
            <a href={`tel:${phoneDigits}`} className="btn btn--ghost">
              📞 Call the owner
            </a>
          )}
        </div>
      </div>

      <button type="button" className="btn btn--ghost" onClick={onReset}>
        Make another booking
      </button>

      <p className="confirm__note">
        This is a booking request, not a confirmed reservation — the owner confirms your dates
        directly. No payment has been charged (online payment is added later).
      </p>
    </div>
  )
}
