import { useMemo, useRef, useState } from 'react'
import house from '../config/house.js'
import {
  nightsBetween,
  formatDate,
  formatMoney,
  formatShort,
  fromISODate,
} from '../utils/dates.js'
import BookingCalendar from '../components/BookingCalendar.jsx'
import GuestForm from '../components/GuestForm.jsx'
import PaymentOptions from '../components/PaymentOptions.jsx'
import BookingConfirmation from '../components/BookingConfirmation.jsx'

const STEPS = ['dates', 'details', 'payment']
const STEP_LABELS = { dates: 'Dates', details: 'Your details', payment: 'Payment' }

const emptyGuest = { name: '', email: '', phone: '', guests: 1, notes: '' }
const emptyPayment = { method: '', payPhone: '' }

// A friendly, human-readable reference generated in the browser (no backend yet).
function makeReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return `MWH-${s}`
}

export default function Booking() {
  const pricing = house.pricing
  const currency = pricing.currency

  // Blocked/booked dates come straight from the config file (no server yet).
  const booked = useMemo(
    () =>
      (house.blockedDates || []).map((r) => ({
        from: fromISODate(r.from),
        to: fromISODate(r.to),
      })),
    [],
  )

  const [range, setRange] = useState(undefined)
  const [step, setStep] = useState('dates')
  const [guest, setGuest] = useState(emptyGuest)
  const [payment, setPayment] = useState(emptyPayment)
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState(null)

  const sectionRef = useRef(null)

  const nights = range?.from && range?.to ? nightsBetween(range.from, range.to) : 0

  const total = useMemo(() => {
    if (pricing.pricePerNight == null) return null
    if (nights <= 0) return null
    return (
      nights * pricing.pricePerNight +
      (pricing.cleaningFee || 0) +
      (pricing.cautionDeposit || 0)
    )
  }, [nights, pricing])

  const scrollTop = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function validateDates() {
    const e = {}
    if (!range?.from || !range?.to) e.dates = 'Please pick your check-in and check-out dates.'
    else if (nights < (pricing.minNights || 1))
      e.dates = `Minimum stay is ${pricing.minNights} night${pricing.minNights > 1 ? 's' : ''}.`
    return e
  }

  function validateDetails() {
    const e = {}
    if (!guest.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email.trim()))
      e.email = 'Please enter a valid email address.'
    if (guest.phone.replace(/[^\d]/g, '').length < 8)
      e.phone = 'Please enter a phone number we can reach you on.'
    return e
  }

  function validatePayment() {
    const e = {}
    if (!payment.method) e.method = 'Please choose how you want to pay.'
    if (
      (payment.method === 'mtnMomo' || payment.method === 'orangeMoney') &&
      payment.payPhone.replace(/[^\d]/g, '').length < 8
    )
      e.payPhone = 'Enter the number you will pay from.'
    return e
  }

  const goNext = () => {
    if (step === 'dates') {
      const e = validateDates()
      setErrors(e)
      if (Object.keys(e).length > 0) return
      setStep('details')
      scrollTop()
      return
    }
    if (step === 'details') {
      const e = validateDetails()
      setErrors(e)
      if (Object.keys(e).length > 0) return
      setStep('payment')
      scrollTop()
    }
  }

  const goBack = () => {
    setErrors({})
    setStep(step === 'payment' ? 'details' : 'dates')
  }

  const confirm = () => {
    const e = validatePayment()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    setConfirmed({
      reference: makeReference(),
      range: { from: range.from, to: range.to },
      nights,
      total,
      guest: { name: guest.name, email: guest.email, phone: guest.phone, guests: guest.guests, notes: guest.notes },
      methodKey: payment.method,
    })
    scrollTop()
  }

  const reset = () => {
    setConfirmed(null)
    setRange(undefined)
    setStep('dates')
    setGuest(emptyGuest)
    setPayment(emptyPayment)
    setErrors({})
    scrollTop()
  }

  const stepIndex = STEPS.indexOf(step)

  return (
    <section className="section booking" id="booking" ref={sectionRef}>
      <div className="container">
        <div className="section__head reveal reveal--left">
          <h2 className="section__title">Check availability &amp; book</h2>
          <p className="section__subtitle">
            Pick your dates, share your details, and choose how to pay.
          </p>
        </div>

        <div className="booking__layout">
          {/* ------------------------------ main panel ------------------------------ */}
          <div className="booking__main card reveal reveal--left">
            {confirmed ? (
              <BookingConfirmation booking={confirmed} onReset={reset} />
            ) : (
              <>
                <ol className="stepper" aria-label="Booking steps">
                  {STEPS.map((s, i) => (
                    <li
                      key={s}
                      className={`stepper__item ${
                        i === stepIndex ? 'is-active' : ''
                      } ${i < stepIndex ? 'is-done' : ''}`}
                    >
                      <span className="stepper__num">{i < stepIndex ? '✓' : i + 1}</span>
                      <span className="stepper__label">{STEP_LABELS[s]}</span>
                    </li>
                  ))}
                </ol>

                {step === 'dates' && (
                  <div className="booking__step">
                    <BookingCalendar range={range} onSelect={setRange} bookedRanges={booked} />
                    {errors.dates && <p className="field__error">{errors.dates}</p>}
                    <div className="booking__nav">
                      <span />
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={goNext}
                        disabled={!range?.from || !range?.to}
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {step === 'details' && (
                  <div className="booking__step">
                    <GuestForm guest={guest} setGuest={setGuest} errors={errors} />
                    <div className="booking__nav">
                      <button type="button" className="btn btn--ghost" onClick={goBack}>
                        Back
                      </button>
                      <button type="button" className="btn btn--primary" onClick={goNext}>
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {step === 'payment' && (
                  <div className="booking__step">
                    <PaymentOptions
                      payment={payment}
                      setPayment={setPayment}
                      total={total}
                      currency={currency}
                      errors={errors}
                    />
                    <div className="booking__nav">
                      <button type="button" className="btn btn--ghost" onClick={goBack}>
                        Back
                      </button>
                      <button type="button" className="btn btn--primary" onClick={confirm}>
                        Confirm booking
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* ------------------------------ summary ------------------------------ */}
          <aside
            className="booking__summary card reveal reveal--fade"
            style={{ '--reveal-delay': '120ms' }}
            aria-label="Price summary"
          >
            <h3 className="summary__title">
              {pricing.pricePerNight == null
                ? 'Price on request'
                : `${formatMoney(pricing.pricePerNight, currency)} `}
              {pricing.pricePerNight != null && <small>/ night</small>}
            </h3>

            <div className="summary__dates">
              {range?.from ? (
                <p>
                  <strong>{formatShort(range.from)}</strong>
                  {range.to ? (
                    <>
                      {' → '}
                      <strong>{formatShort(range.to)}</strong>
                    </>
                  ) : (
                    <span className="summary__hint"> — now pick a check-out date</span>
                  )}
                </p>
              ) : (
                <p className="summary__hint">Select your dates to see the total.</p>
              )}
            </div>

            {nights > 0 && pricing.pricePerNight != null && (
              <ul className="summary__lines">
                <li>
                  <span>
                    {formatMoney(pricing.pricePerNight, currency)} × {nights} night
                    {nights > 1 ? 's' : ''}
                  </span>
                  <span>{formatMoney(pricing.pricePerNight * nights, currency)}</span>
                </li>
                {pricing.cleaningFee > 0 && (
                  <li>
                    <span>Cleaning fee</span>
                    <span>{formatMoney(pricing.cleaningFee, currency)}</span>
                  </li>
                )}
                {pricing.cautionDeposit > 0 && (
                  <li>
                    <span>Refundable deposit</span>
                    <span>{formatMoney(pricing.cautionDeposit, currency)}</span>
                  </li>
                )}
                <li className="summary__total">
                  <span>Total</span>
                  <span>{formatMoney(total, currency)}</span>
                </li>
              </ul>
            )}

            {nights > 0 && (
              <p className="summary__stayline">
                {formatDate(range.from)} → {formatDate(range.to)}
              </p>
            )}

            <p className="summary__pay">Pay by cash, MTN MoMo or Orange Money.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
