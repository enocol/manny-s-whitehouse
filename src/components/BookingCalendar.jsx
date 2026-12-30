import { useEffect, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { startOfToday } from '../utils/dates.js'

// Shows a calendar where past days and already-booked days are disabled, and
// the guest can drag-select a range (check-in → check-out).
export default function BookingCalendar({ range, onSelect, bookedRanges }) {
  const today = startOfToday()

  // Show two months side by side on wider screens, one on phones.
  const [months, setMonths] = useState(1)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 760px)')
    const update = () => setMonths(mq.matches ? 2 : 1)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const disabled = [{ before: today }, ...bookedRanges]

  return (
    <div className="calendar">
      <DayPicker
        mode="range"
        numberOfMonths={months}
        selected={range}
        onSelect={onSelect}
        disabled={disabled}
        excludeDisabled
        startMonth={today}
        showOutsideDays={false}
        modifiers={{ booked: bookedRanges }}
        modifiersClassNames={{ booked: 'day-booked' }}
      />

      <ul className="calendar__legend" aria-hidden="true">
        <li>
          <span className="swatch swatch--available" /> Available
        </li>
        <li>
          <span className="swatch swatch--selected" /> Your stay
        </li>
        <li>
          <span className="swatch swatch--booked" /> Booked
        </li>
      </ul>
    </div>
  )
}
