import { primaryPhone, routeHref, routeLabel, siteConfig, telHref } from '../config/site.ts'

const LINKS = [
  { href: '#price', label: 'Прайс' },
  { href: '#locations', label: 'Точки прокату' },
  { href: '#about', label: 'Про нас' },
  { href: '#contacts', label: 'Контакти' },
]

export function Footer() {
  const location = siteConfig.locations[0]
  const phone = primaryPhone()
  const callHref = telHref(phone)
  const route = location ? routeHref(location) : ''

  return (
    <footer className="site-footer" id="contacts">
      <div className="wrap footer-grid">
        <div>
          <h2>Контакти</h2>
          {location?.address.trim() ? <p className="footer-address">{location.address}</p> : null}
          {callHref ? <a href={callHref}>{phone}</a> : null}
          {route ? (
            <p>
              <a href={route} {...(route.startsWith('tel:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                {location ? routeLabel(location) : 'Маршрут'}
              </a>
            </p>
          ) : null}
        </div>
        <nav className="footer-nav" aria-label="Розділи у підвалі">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
