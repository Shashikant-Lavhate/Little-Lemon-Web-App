import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  validateBookingForm,
  hasValidationErrors,
  isPastDate,
  isValidTime,
  getTodayString,
  MIN_GUESTS,
  MAX_GUESTS,
} from './validation'

const validForm = {
  fullName: 'Jane Doe',
  email: 'jane@example.com',
  contact: '',
  date: '2099-06-15',
  time: '18:00',
  guests: '4',
  specialRequests: '',
}

describe('validateBookingForm', () => {
  it('returns no errors for a valid form', () => {
    const errors = validateBookingForm(validForm)
    expect(hasValidationErrors(errors)).toBe(false)
  })

  it('requires full name', () => {
    const errors = validateBookingForm({ ...validForm, fullName: '' })
    expect(errors.fullName).toBeTruthy()
  })

  it('rejects short full name', () => {
    const errors = validateBookingForm({ ...validForm, fullName: 'J' })
    expect(errors.fullName).toMatch(/2 characters/)
  })

  it('requires and validates email format', () => {
    expect(validateBookingForm({ ...validForm, email: '' }).email).toBeTruthy()
    expect(validateBookingForm({ ...validForm, email: 'not-an-email' }).email).toMatch(
      /valid email/,
    )
  })

  it('validates contact when provided', () => {
    const errors = validateBookingForm({ ...validForm, contact: 'abc' })
    expect(errors.contact).toMatch(/valid contact/)
  })

  it('rejects past dates', () => {
    const errors = validateBookingForm({ ...validForm, date: '2000-01-01' })
    expect(errors.date).toMatch(/past/)
  })

  it('requires date and time', () => {
    expect(validateBookingForm({ ...validForm, date: '' }).date).toBeTruthy()
    expect(validateBookingForm({ ...validForm, time: '' }).time).toBeTruthy()
  })

  it('rejects time outside restaurant hours', () => {
    expect(validateBookingForm({ ...validForm, time: '08:00' }).time).toBeTruthy()
    expect(validateBookingForm({ ...validForm, time: '23:00' }).time).toBeTruthy()
  })

  it('enforces guest count range', () => {
    expect(validateBookingForm({ ...validForm, guests: '' }).guests).toBeTruthy()
    expect(validateBookingForm({ ...validForm, guests: '0' }).guests).toMatch(
      String(MIN_GUESTS),
    )
    expect(validateBookingForm({ ...validForm, guests: '99' }).guests).toMatch(
      String(MAX_GUESTS),
    )
  })
})

describe('isPastDate', () => {
  it('returns false for today', () => {
    expect(isPastDate(getTodayString())).toBe(false)
  })
})

describe('isValidTime', () => {
  it('accepts slots within opening hours', () => {
    expect(isValidTime('12:00')).toBe(true)
    expect(isValidTime('21:30')).toBe(true)
  })

  it('rejects invalid slots', () => {
    expect(isValidTime('')).toBe(false)
    expect(isValidTime('09:00')).toBe(false)
  })
})
