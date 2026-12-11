import { useEffect, useId, useRef, useState } from 'react'
import { primaryPhone, siteConfig, telHref } from '../config/site.ts'

const LINKS = [
  { href: '#price', label: 'Прайс' },
  { href: '#locations', label: 'Точки прокату' },
  { href: '#about', label: 'Про нас' },
  { href: '#contacts', label: 'Контакти' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const phone = primaryPhone()
  const callHref = telHref(phone)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" onClick={close}>
          {siteConfig.rentalName}
        </a>
        <div className="header-tools">
          {callHref ? (
            <a className="call-link" href={callHref}>
              Подзвонити
            </a>
          ) : null}
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Закрити' : 'Меню'}
          </button>
        </div>
        <nav id={menuId} className={open ? 'header-nav is-open' : 'header-nav'} aria-label="Розділи сторінки">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
