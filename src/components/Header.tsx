import { demoConfig } from '../config/demo.ts'
import { useDemo } from '../state/DemoContext.tsx'

function scrollToId(id: string) {
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 0)
}

export function Header() {
  const { view, setView, data } = useDemo()
  const pending = data.requests.filter((request) => request.status === 'pending').length

  const openCatalog = () => {
    setView('catalog')
    scrollToId('gear')
  }

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <div className="brand">
          <p className="brand-name">{demoConfig.rentalName}</p>
          <span className="demo-badge">Демо</span>
        </div>
        <nav className="header-nav" aria-label="Розділи сторінки">
          <button type="button" onClick={openCatalog}>
            Каталог
          </button>
          <a href="#contacts">Контакти</a>
          <button
            type="button"
            className="staff-toggle"
            aria-pressed={view === 'staff'}
            onClick={() => setView(view === 'staff' ? 'catalog' : 'staff')}
          >
            Режим працівника
            {pending > 0 ? <span className="pending-count">{pending}</span> : null}
          </button>
        </nav>
      </div>
    </header>
  )
}
