export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" id="about">
      <div className="site-footer__grid">
        <div>
          <h2>Little Lemon</h2>
          <p>Authentic Mediterranean flavors in a welcoming neighborhood setting.</p>
        </div>
        <div>
          <h3>Hours</h3>
          <ul>
            <li>Mon–Thu: 11:00 – 22:00</li>
            <li>Fri–Sat: 11:00 – 23:00</li>
            <li>Sun: 11:00 – 21:00</li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <address>
            123 Lemon Street
            <br />
            Chicago, IL
            <br />
            <a href="tel:+13125550123">(312) 555-0123</a>
            <br />
            <a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a>
          </address>
        </div>
      </div>
      <p className="site-footer__copy">
        &copy; {year} Little Lemon. All rights reserved.
      </p>
    </footer>
  )
}
