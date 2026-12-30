import { differenceInCalendarDays, format, parseISO } from 'date-fns'

// Number of nights between two dates (check-out minus check-in).
export function nightsBetween(from, to) {
  if (!from || !to) return 0
  return Math.max(0, differenceInCalendarDays(to, from))
}

// e.g. "Mon, 05 Jan 2027"
export function formatDate(date) {
  if (!date) return ''
  return format(date, 'EEE, dd MMM yyyy')
}

// e.g. "05 Jan"
export function formatShort(date) {
  if (!date) return ''
  return format(date, 'dd MMM')
}

// Format an amount of money, e.g. 25000 -> "25,000 FCFA"
export function formatMoney(amount, currency = 'FCFA') {
  if (amount == null) return 'On request'
  const rounded = Math.round(amount)
  const withSeparators = rounded.toLocaleString('en-US')
  return `${withSeparators} ${currency}`
}

// Today's date with the time stripped off (midnight), so comparisons are clean.
export function startOfToday() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

// A Date -> "YYYY-MM-DD" (what the API expects).
export function toISODate(date) {
  return date ? format(date, 'yyyy-MM-dd') : ''
}

// "YYYY-MM-DD" -> a Date at local midnight (what the calendar expects).
export function fromISODate(s) {
  return s ? parseISO(s) : undefined
}
