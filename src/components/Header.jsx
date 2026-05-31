export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__brand">
        <img
          src="/logo.svg"
          alt=""
          width={48}
          height={48}
          className="site-header__logo"
          aria-hidden="true"
        />
        <div>
          <p className="site-header__location">Chicago</p>
          <h1 className="site-header__title">Little Lemon</h1>
        </div>
      </div>
      <nav className="site-header__nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#booking">Reservations</a>
        <a href="#about">About</a>
      </nav>
    </header>
  )
}
