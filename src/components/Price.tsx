import { useMemo, useState } from 'react'
import {
  locationById,
  priceLabel,
  showLocationFilter,
  siteConfig,
  type PriceItem,
} from '../config/site.ts'
import { publicUrl } from '../lib/publicUrl.ts'

function visibleItems(locationId: string): PriceItem[] {
  return siteConfig.prices.filter((item) => locationId === 'all' || item.locationId === locationId)
}

export function Price() {
  const canFilter = showLocationFilter()
  const [locationId, setLocationId] = useState('all')
  const items = useMemo(() => visibleItems(canFilter ? locationId : 'all'), [canFilter, locationId])
  const terms = [
    siteConfig.deposit.trim() ? { label: 'Застава', text: siteConfig.deposit.trim() } : null,
    siteConfig.issueRules.trim() ? { label: 'Видача', text: siteConfig.issueRules.trim() } : null,
    siteConfig.insurance.trim() ? { label: 'Страховка', text: siteConfig.insurance.trim() } : null,
  ].filter((term) => term != null)

  return (
    <section className="band" id="price" aria-labelledby="price-title">
      <div className="wrap">
        <h2 id="price-title">Прайс</h2>
        <p className="lead">Спорядження, склад комплекту і ціна за добу.</p>
        {canFilter ? (
          <label className="location-filter">
            <span>Точка</span>
            <select value={locationId} onChange={(event) => setLocationId(event.target.value)}>
              <option value="all">Усі точки</option>
              {siteConfig.locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <div className="price-groups">
          {siteConfig.categories.map((category) => {
            const rows = items.filter((item) => item.category === category.id)
            if (rows.length === 0) return null
            const image = category.image.trim()
            return (
              <article className="price-group" key={category.id}>
                {image ? (
                  <img src={publicUrl(image)} alt="" />
                ) : null}
                <div>
                  <h3>{category.label}</h3>
                  <div className="price-table" role="table" aria-label={category.label}>
                    <div className="price-head" role="row">
                      <span role="columnheader">Спорядження</span>
                      <span role="columnheader">У комплекті</span>
                      <span role="columnheader">За добу</span>
                    </div>
                    {rows.map((item) => (
                      <div className="price-row" role="row" key={item.id}>
                        <span role="cell">{item.name}</span>
                        <span role="cell">{item.includes}</span>
                        <strong role="cell">{priceLabel(item)}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        {siteConfig.priceNote.trim() ? <p className="price-note">{siteConfig.priceNote}</p> : null}
        {terms.length > 0 ? (
          <ul className="terms">
            {terms.map((term) => (
              <li key={term.label}>
                <strong>{term.label}. </strong>
                {term.text}
              </li>
            ))}
          </ul>
        ) : null}
        {canFilter && locationId !== 'all' ? (
          <p className="fine">Тарифи точки «{locationById(locationId)?.name}».</p>
        ) : null}
      </div>
    </section>
  )
}
