import { demoConfig } from '../config/demo.ts'
import { inclusiveDays } from '../domain/dates.ts'
import { formatPeriod } from '../domain/format.ts'
import { publicUrl } from '../lib/publicUrl.ts'
import { useDemo, type SizeFilter } from '../state/DemoContext.tsx'

export function HeroBanner() {
  const desktop = demoConfig.heroImage.trim()
  const mobile = demoConfig.heroImageMobile.trim()

  return (
    <section className="hero" aria-labelledby="page-title">
      <picture className="hero-media">
        {mobile ? <source media="(max-width: 959px)" srcSet={publicUrl(mobile)} /> : null}
        <img src={publicUrl(desktop || mobile)} alt="" />
      </picture>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="wrap hero-copy">
        <p className="kicker">{demoConfig.locationLine}</p>
        <h1 id="page-title">{demoConfig.title}</h1>
        <p className="subtitle">{demoConfig.subtitle}</p>
        <a className="btn primary hero-cta" href="#picker">
          Підібрати комплект
        </a>
      </div>
    </section>
  )
}

export function Picker() {
  const { filters, setStart, setEnd, setCategory, setSize } = useDemo()
  const days = inclusiveDays(filters.start, filters.end)
  const sizes = Array.from(new Set(demoConfig.catalog.map((sku) => sku.bootSizeEu))).sort((a, b) => a - b)

  return (
    <form id="picker" className="filters" onSubmit={(event) => event.preventDefault()}>
      <label className="field">
        <span>З</span>
        <input type="date" value={filters.start} onChange={(event) => setStart(event.target.value)} />
      </label>
      <label className="field">
        <span>По</span>
        <input type="date" value={filters.end} onChange={(event) => setEnd(event.target.value)} />
      </label>
      <label className="field field-wide">
        <span>Категорія</span>
        <select value={filters.category} onChange={(event) => setCategory(event.target.value)}>
          {demoConfig.categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field field-wide">
        <span>Розмір EU</span>
        <select
          value={String(filters.size)}
          onChange={(event) => {
            const value = event.target.value
            const next: SizeFilter = value === 'all' ? 'all' : Number(value)
            setSize(next)
          }}
        >
          <option value="all">Усі</option>
          {sizes.map((size) => (
            <option key={size} value={size}>
              EU {size}
            </option>
          ))}
        </select>
      </label>
      <p className="period" id="period-summary">
        {formatPeriod(filters.start, filters.end, days)}
      </p>
    </form>
  )
}
