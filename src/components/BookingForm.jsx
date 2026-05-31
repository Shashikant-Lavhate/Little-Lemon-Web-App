import { useState } from 'react'
import InputField from './InputField'
import Button from './Button'
import {
  INITIAL_FORM,
  getTodayString,
  validateBookingForm,
  hasValidationErrors,
  MIN_GUESTS,
  MAX_GUESTS,
  OPENING_HOUR,
  CLOSING_HOUR,
} from '../utils/validation'
import { submitBooking } from '../utils/submitBooking'

const TIME_OPTIONS = []
for (let hour = OPENING_HOUR; hour < CLOSING_HOUR; hour += 1) {
  for (const minute of ['00', '30']) {
    const value = `${String(hour).padStart(2, '0')}:${minute}`
    TIME_OPTIONS.push(value)
  }
}

export default function BookingForm({ simulateSubmissionFailure = false }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [confirmation, setConfirmation] = useState(null)
  const [submitError, setSubmitError] = useState('')

  const today = getTodayString()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    setSubmitError('')
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const fieldErrors = validateBookingForm(form)
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }))
    }
  }

  const resetForm = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    setTouched({})
    setStatus('idle')
    setConfirmation(null)
    setSubmitError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched({
      fullName: true,
      email: true,
      contact: true,
      date: true,
      time: true,
      guests: true,
    })

    const validationErrors = validateBookingForm(form)
    setErrors(validationErrors)

    if (hasValidationErrors(validationErrors)) {
      setStatus('idle')
      return
    }

    setStatus('submitting')
    setSubmitError('')

    try {
      const result = await submitBooking(
        {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          contact: form.contact.trim(),
          date: form.date,
          time: form.time,
          guests: Number(form.guests),
          specialRequests: form.specialRequests.trim(),
        },
        { simulateFailure: simulateSubmissionFailure },
      )
      setConfirmation(result)
      setStatus('success')
      setForm(INITIAL_FORM)
      setTouched({})
      setErrors({})
    } catch (err) {
      setStatus('error')
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    }
  }

  const showError = (field) => touched[field] && errors[field]

  if (status === 'success' && confirmation) {
    return (
      <section
        className="booking-success"
        aria-labelledby="booking-success-title"
        role="status"
      >
        <h2 id="booking-success-title">Reservation confirmed</h2>
        <p>
          Thank you, <strong>{confirmation.fullName}</strong>. Your table for{' '}
          <strong>{confirmation.guests}</strong> guest
          {confirmation.guests > 1 ? 's' : ''} is booked on{' '}
          <strong>{confirmation.date}</strong> at <strong>{confirmation.time}</strong>.
        </p>
        <p className="booking-success__id">
          Confirmation ID: <span>{confirmation.confirmationId}</span>
        </p>
        <p>A confirmation email will be sent to {confirmation.email}.</p>
        <Button type="button" onClick={resetForm}>
          Book another table
        </Button>
      </section>
    )
  }

  return (
    <section className="booking" aria-labelledby="booking-form-title">
      <header className="booking__header">
        <h2 id="booking-form-title">Reserve a table</h2>
        <p>Complete the form below to book your dining experience at Little Lemon.</p>
      </header>

      {submitError && (
        <div className="booking__banner booking__banner--error" role="alert">
          {submitError}
        </div>
      )}

      <form className="booking__form" onSubmit={handleSubmit} noValidate>
        <InputField
          id="fullName"
          name="fullName"
          label="Full name"
          value={form.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={showError('fullName')}
          required
          autoComplete="name"
        />

        <InputField
          id="email"
          name="email"
          type="email"
          label="Email address"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={showError('email')}
          required
          autoComplete="email"
        />

        <InputField
          id="contact"
          name="contact"
          type="tel"
          label="Contact number"
          value={form.contact}
          onChange={handleChange}
          onBlur={handleBlur}
          error={showError('contact')}
          optional
          autoComplete="tel"
          hint="Include country code if applicable."
        />

        <div className="booking__row">
          <InputField
            id="date"
            name="date"
            type="date"
            label="Reservation date"
            value={form.date}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('date')}
            required
            min={today}
          />

          <InputField
            id="time"
            name="time"
            label="Reservation time"
            value={form.time}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('time')}
            required
          >
            <select
              id="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-required="true"
              aria-invalid={showError('time') ? 'true' : undefined}
              aria-describedby={showError('time') ? 'time-error' : undefined}
              className="field__control"
            >
              <option value="">Select a time</option>
              {TIME_OPTIONS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </InputField>
        </div>

        <InputField
          id="guests"
          name="guests"
          type="number"
          label="Number of guests"
          value={form.guests}
          onChange={handleChange}
          onBlur={handleBlur}
          error={showError('guests')}
          required
          min={MIN_GUESTS}
          max={MAX_GUESTS}
          hint={`Between ${MIN_GUESTS} and ${MAX_GUESTS} diners.`}
        />

        <InputField
          id="specialRequests"
          name="specialRequests"
          label="Special requests"
          value={form.specialRequests}
          onChange={handleChange}
          optional
        >
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={form.specialRequests}
            onChange={handleChange}
            rows={4}
            className="field__control field__control--textarea"
            placeholder="Allergies, seating preferences, celebrations…"
          />
        </InputField>

        <div className="booking__actions">
          <Button type="submit" isLoading={status === 'submitting'}>
            Reserve table
          </Button>
          <Button type="button" variant="secondary" onClick={resetForm}>
            Clear form
          </Button>
        </div>
      </form>
    </section>
  )
}
