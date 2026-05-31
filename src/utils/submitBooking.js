/**
 * Simulates an API booking request. Rejects when simulateFailure is true.
 */
export function submitBooking(payload, { simulateFailure = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateFailure) {
        reject(new Error('Unable to complete your reservation. Please try again.'))
        return
      }
      resolve({
        confirmationId: `LL-${Date.now().toString(36).toUpperCase()}`,
        ...payload,
      })
    }, 600)
  })
}
