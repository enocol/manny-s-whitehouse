import house from '../config/house.js'

// Shown at the "details" step. Collects who is booking and how to reach them.
// (No account needed — there is no backend yet; the request is finalised with
// the owner by phone / WhatsApp from the confirmation screen.)
export default function GuestForm({ guest, setGuest, errors = {} }) {
  const update = (field) => (e) => setGuest({ ...guest, [field]: e.target.value })
  const guestOptions = Array.from({ length: house.details.guests }, (_, i) => i + 1)

  return (
    <div className="form">
      <label className="field">
        <span className="field__label">Full name *</span>
        <input
          type="text"
          value={guest.name}
          onChange={update('name')}
          placeholder="e.g. Enoh Collins"
          className={errors.name ? 'is-invalid' : ''}
          autoComplete="name"
        />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </label>

      <div className="form__row">
        <label className="field">
          <span className="field__label">Email *</span>
          <input
            type="email"
            value={guest.email}
            onChange={update('email')}
            placeholder="you@example.com"
            className={errors.email ? 'is-invalid' : ''}
            autoComplete="email"
          />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </label>

        <label className="field">
          <span className="field__label">Phone / WhatsApp *</span>
          <input
            type="tel"
            value={guest.phone}
            onChange={update('phone')}
            placeholder="+237 6XX XX XX XX"
            className={errors.phone ? 'is-invalid' : ''}
            autoComplete="tel"
          />
          {errors.phone && <span className="field__error">{errors.phone}</span>}
        </label>
      </div>

      <div className="form__row">
        <label className="field">
          <span className="field__label">Number of guests</span>
          <select value={guest.guests} onChange={update('guests')}>
            {guestOptions.map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span className="field__label">Anything we should know? (optional)</span>
        <textarea
          rows={3}
          value={guest.notes}
          onChange={update('notes')}
          placeholder="Arrival time, special requests, etc."
        />
      </label>
    </div>
  )
}
