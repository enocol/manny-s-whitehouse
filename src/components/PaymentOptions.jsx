import house from '../config/house.js'
import { formatMoney } from '../utils/dates.js'

// =============================================================================
//  NOTE FOR DEVELOPERS — wiring up real payments later
// -----------------------------------------------------------------------------
//  Right now this collects the guest's choice and shows instructions. It does
//  NOT move any money. To take real mobile-money payments you will need a small
//  backend (the API keys must never live in the browser):
//    • MTN MoMo    → "Collection" API  (momodeveloper.mtn.com)
//    • Orange Money→ Orange Money Web Payment API (developer.orange.com)
//  The backend would create a payment request, then this screen would poll it
//  until it is confirmed. Cash stays as-is (paid on arrival).
// =============================================================================

const METHODS = [
  {
    key: 'cash',
    emoji: '💵',
    config: house.payment.cash,
  },
  {
    key: 'mtnMomo',
    emoji: '📱',
    config: house.payment.mtnMomo,
    brandClass: 'pay--mtn',
  },
  {
    key: 'orangeMoney',
    emoji: '🟠',
    config: house.payment.orangeMoney,
    brandClass: 'pay--orange',
  },
]

export default function PaymentOptions({ payment, setPayment, total, currency, errors }) {
  const available = METHODS.filter((m) => m.config?.enabled)

  const pick = (key) => setPayment({ ...payment, method: key })

  return (
    <div className="pay">
      <p className="pay__amount">
        Amount due: <strong>{formatMoney(total, currency)}</strong>
      </p>

      <div className="pay__options" role="radiogroup" aria-label="Payment method">
        {available.map((m) => {
          const selected = payment.method === m.key
          return (
            <div key={m.key} className={`pay__option ${m.brandClass || ''}`}>
              <label className={`pay__card ${selected ? 'is-selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value={m.key}
                  checked={selected}
                  onChange={() => pick(m.key)}
                />
                <span className="pay__emoji" aria-hidden="true">
                  {m.emoji}
                </span>
                <span className="pay__label">{m.config.label}</span>
              </label>

              {selected && m.key === 'cash' && (
                <div className="pay__detail">
                  <p>
                    Reserve now and pay <strong>{formatMoney(total, currency)}</strong> in
                    cash when you arrive. Your dates are held once you confirm.
                  </p>
                </div>
              )}

              {selected && (m.key === 'mtnMomo' || m.key === 'orangeMoney') && (
                <div className="pay__detail">
                  <ol className="pay__steps">
                    <li>
                      Dial <strong>{m.config.ussd}</strong> on your {m.config.label} line.
                    </li>
                    <li>
                      Send <strong>{formatMoney(total, currency)}</strong> to{' '}
                      <strong>{m.config.payNumber}</strong> ({m.config.accountName}).
                    </li>
                    <li>Enter the number you paid from below, then confirm.</li>
                  </ol>
                  <label className="field">
                    <span className="field__label">
                      Your {m.config.label} number *
                    </span>
                    <input
                      type="tel"
                      value={payment.payPhone}
                      onChange={(e) =>
                        setPayment({ ...payment, payPhone: e.target.value })
                      }
                      placeholder="+237 6XX XX XX XX"
                      className={errors.payPhone ? 'is-invalid' : ''}
                    />
                    {errors.payPhone && (
                      <span className="field__error">{errors.payPhone}</span>
                    )}
                  </label>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {errors.method && <p className="field__error">{errors.method}</p>}
    </div>
  )
}
