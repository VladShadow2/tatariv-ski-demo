import { useState } from 'react'
import { demoConfig, findSku } from '../config/demo.ts'
import { inclusiveDays } from '../domain/dates.ts'
import { dayWord, formatUah } from '../domain/format.ts'
import { freeUnitIds } from '../domain/logic.ts'
import { useDemo } from '../state/DemoContext.tsx'
import { KitVisual } from './KitVisual.tsx'
import { RequestDialog } from './RequestDialog.tsx'

export function Catalog() {
  const { filters, data, resetFilters } = useDemo()
  const [requestSkuId, setRequestSkuId] = useState<string | null>(null)
  const days = inclusiveDays(filters.start, filters.end)
  const visible = demoConfig.catalog.filter((sku) => {
    if (filters.category !== 'all' && sku.category !== filters.category) return false
    if (filters.size !== 'all' && sku.bootSizeEu !== filters.size) return false
    return true
  })

  return (
    <section className="catalog-section" id="gear" aria-labelledby="gear-title">
      <h2 id="gear-title">Спорядження на ваші дати</h2>
      {visible.length === 0 ? (
        <div className="empty">
          <p>За цими фільтрами комплектів немає</p>
          <button type="button" className="btn primary" onClick={resetFilters}>
            Скинути фільтри
          </button>
        </div>
      ) : (
        <div className="catalog">
          {visible.map((sku) => {
            const free = freeUnitIds(
              sku.units.map((unit) => unit.unitId),
              data.bookings,
              filters.start,
              filters.end,
            ).length
            return (
              <article key={sku.skuId} className="card" data-sku={sku.skuId} data-free={free}>
                <KitVisual category={sku.category} image={sku.image} />
                <div className="card-body">
                  <h3>{sku.name}</h3>
                  <p className="meta">EU {sku.bootSizeEu}</p>
                  <p className="composition">{sku.composition}</p>
                  <div className="price-row">
                    <p className="price">{formatUah(sku.pricePerDay)} / день</p>
                    <p className="total">
                      За {days} {dayWord(days)}: {formatUah(sku.pricePerDay * days)}
                    </p>
                  </div>
                  <p className={free > 0 ? 'badge free' : 'badge busy'}>{free > 0 ? `Вільно: ${free}` : 'Зайнято на ці дати'}</p>
                  <button
                    type="button"
                    className="btn primary"
                    disabled={free === 0}
                    onClick={() => setRequestSkuId(sku.skuId)}
                  >
                    Залишити заявку
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
      {requestSkuId && findSku(requestSkuId) ? (
        <RequestDialog skuId={requestSkuId} onClose={() => setRequestSkuId(null)} />
      ) : null}
    </section>
  )
}
