const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[\d\s+()-]{7,20}$/

export const MIN_GUESTS = 1
export const MAX_GUESTS = 10
export const OPENING_HOUR = 11
export const CLOSING_HOUR = 22

export const INITIAL_FORM = {
  fullName: '',
  email: '',
  contact: '',
  date: '',
  time: '',
  guests: '',
  specialRequests: '',
}

export function getTodayString() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isPastDate(dateString) {
  if (!dateString) return false
  const selected = new Date(`${dateString}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return selected < today
}

export function isValidTime(timeString) {
  if (!timeString) return false
  const [hours] = timeString.split(':').map(Number)
  return hours >= OPENING_HOUR && hours < CLOSING_HOUR
}

export function validateBookingForm(values) {
  const errors = {}

  const name = values.fullName?.trim() ?? ''
  if (!name) {
    errors.fullName = 'Full name is required.'
  } else if (name.length < 2) {
    errors.fullName = 'Please enter at least 2 characters.'
  }

  const email = values.email?.trim() ?? ''
  if (!email) {
    errors.email = 'Email address is required.'
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  const contact = values.contact?.trim() ?? ''
  if (contact && !PHONE_REGEX.test(contact)) {
    errors.contact = 'Please enter a valid contact number.'
  }

  const date = values.date ?? ''
  if (!date) {
    errors.date = 'Reservation date is required.'
  } else if (isPastDate(date)) {
    errors.date = 'Date cannot be in the past.'
  }

  const time = values.time ?? ''
  if (!time) {
    errors.time = 'Reservation time is required.'
  } else if (!isValidTime(time)) {
    errors.time = `Please choose a time between ${OPENING_HOUR}:00 and ${CLOSING_HOUR - 1}:59.`
  }

  const guestsRaw = values.guests
  if (guestsRaw === '' || guestsRaw === null || guestsRaw === undefined) {
    errors.guests = 'Number of guests is required.'
  } else {
    const guests = Number(guestsRaw)
    if (!Number.isInteger(guests) || guests < MIN_GUESTS || guests > MAX_GUESTS) {
      errors.guests = `Guests must be between ${MIN_GUESTS} and ${MAX_GUESTS}.`
    }
  }

  return errors
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0
}
