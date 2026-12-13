import { Link } from '@tanstack/react-router'
import { CONFIG, hasBusinessPhone, phoneLink, waLink } from '../config'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <Brand />
            <p>The WhatsApp assistant for South African optometry practices, by {CONFIG.site.company}.</p>
          </div>
          <nav aria-label="Pages">
            <h2>Pages</h2>
            {CONFIG.navigation.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}
            <Link to="/book-demo">Book a demo</Link>
          </nav>
          <nav aria-label="Legal">
            <h2>Legal</h2>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of service</Link>
            <Link to="/cookies">Cookie notice</Link>
          </nav>
          {hasBusinessPhone && <div>
            <h2>Talk to us</h2>
            <a href={phoneLink(CONFIG.site.phone)}>{CONFIG.site.phone}</a>
            <a href={waLink(CONFIG.site.phone)}>Message us on WhatsApp</a>
          </div>}
        </div>
        <button className="button button--text button--small" onClick={() => window.dispatchEvent(new Event("sightflow-cookie-settings"))}>Cookie settings</button>
        <p className="site-footer__end">© {new Date().getFullYear()} {CONFIG.site.company}</p>
      </div>
    </footer>
  )
}
