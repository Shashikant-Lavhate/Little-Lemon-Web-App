import Button from './Button'

export default function Hero({ onBookClick }) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__location">Chicago</p>
        <h2 id="hero-title">Little Lemon</h2>
        <p className="hero__tagline">Mediterranean cuisine with a modern twist</p>
        <p className="hero__description">
          Family-owned restaurant serving fresh, seasonal dishes in the heart of the city.
          Book your table today for an unforgettable dining experience.
        </p>
        <Button type="button" onClick={onBookClick}>
          Reserve a table
        </Button>
      </div>
      <div className="hero__visual" aria-hidden="true">
        <div className="hero__plate" />
      </div>
    </section>
  )
}
