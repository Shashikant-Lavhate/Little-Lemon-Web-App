import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookingForm from './BookingForm'
import { getTodayString } from '../utils/validation'

describe('BookingForm', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders all required form inputs', () => {
    render(<BookingForm />)

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/contact number/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/reservation date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/reservation time/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/special requests/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /reserve table/i })).toBeInTheDocument()
  })

  it('shows validation errors on empty submit', async () => {
    const user = userEvent.setup()
    render(<BookingForm />)

    await user.click(screen.getByRole('button', { name: /reserve table/i }))

    await waitFor(() => {
      expect(screen.getByText(/full name is required/i)).toBeInTheDocument()
      expect(screen.getByText(/email address is required/i)).toBeInTheDocument()
      expect(screen.getByText(/reservation date is required/i)).toBeInTheDocument()
      expect(screen.getByText(/reservation time is required/i)).toBeInTheDocument()
      expect(screen.getByText(/number of guests is required/i)).toBeInTheDocument()
    })
  })

  it('shows email format error for invalid email', async () => {
    const user = userEvent.setup()
    render(<BookingForm />)

    await user.type(screen.getByLabelText(/full name/i), 'John Smith')
    await user.type(screen.getByLabelText(/email address/i), 'bad-email')
    await user.click(screen.getByRole('button', { name: /reserve table/i }))

    await waitFor(() => {
      expect(screen.getByText(/valid email address/i)).toBeInTheDocument()
    })
  })

  it('shows success confirmation after valid submission', async () => {
    const user = userEvent.setup()
    render(<BookingForm />)

    await user.type(screen.getByLabelText(/full name/i), 'Maria Garcia')
    await user.type(screen.getByLabelText(/email address/i), 'maria@example.com')
    await user.type(screen.getByLabelText(/reservation date/i), getTodayString())
    await user.selectOptions(screen.getByLabelText(/reservation time/i), '19:00')
    await user.type(screen.getByLabelText(/number of guests/i), '2')
    await user.click(screen.getByRole('button', { name: /reserve table/i }))

    await vi.advanceTimersByTimeAsync(700)

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument()
      expect(screen.getByText(/reservation confirmed/i)).toBeInTheDocument()
      expect(screen.getByText(/Maria Garcia/)).toBeInTheDocument()
    })
  })

  it('shows submission error when network simulation fails', async () => {
    const user = userEvent.setup()
    render(<BookingForm simulateSubmissionFailure />)

    await user.type(screen.getByLabelText(/full name/i), 'Alex Kim')
    await user.type(screen.getByLabelText(/email address/i), 'alex@example.com')
    await user.type(screen.getByLabelText(/reservation date/i), getTodayString())
    await user.selectOptions(screen.getByLabelText(/reservation time/i), '12:00')
    await user.type(screen.getByLabelText(/number of guests/i), '3')
    await user.click(screen.getByRole('button', { name: /reserve table/i }))

    await vi.advanceTimersByTimeAsync(700)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/unable to complete/i)
    })
  })
})
