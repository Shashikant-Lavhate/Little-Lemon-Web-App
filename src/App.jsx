import { useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import './App.css'

function App() {
  const bookingRef = useRef(null)

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    const firstInput = bookingRef.current?.querySelector('input, select, textarea')
    firstInput?.focus()
  }

  return (
    <>
      <a className="skip-link" href="#booking">
        Skip to reservation form
      </a>
      <Header />
      <main>
        <Hero onBookClick={scrollToBooking} />
        <div id="booking" ref={bookingRef} className="booking-section">
          <BookingForm />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
