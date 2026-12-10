import { useEffect, useState } from 'react'
import { findSku } from '../config/demo.ts'
import { formatRange, formatUah } from '../domain/format.ts'
import type { RentalRequest } from '../domain/types.ts'
import { useDemo } from '../state/DemoContext.tsx'

const STATUS_LABEL = {
  pending: 'Очікує',
  confirmed: 'Підтверджено',
  rejected: 'Відхилено',
  cancelled: 'Скасовано',
} as const

function RequestActions({ request }: { request: RentalRequest }) {
  const { confirmRequest, rejectRequest, cancelRequest } = useDemo()

  if (request.status === 'pending') {
    return (
      <div className="actions">
        <button type="button" className="btn primary" onClick={() => confirmRequest(request.requestId)}>
          Підтвердити
        </button>
        <button type="button" className="btn ghost" onClick={() => rejectRequest(request.requestId)}>
          Відхилити
        </button>
      </div>
    )
  }

  if (request.status === 'confirmed') {
    return (
      <div className="actions">
        <button type="button" className="btn ghost" onClick={() => cancelRequest(request.requestId)}>
          Скасувати бронювання
        </button>
      </div>
    )
  }

  return null
}

function RequestCard({ request }: { request: RentalRequest }) {
  const sku = findSku(request.skuId)
  return (
    <article className="request-card" data-request={request.requestId} data-status={request.status}>
      <div className="request-top">
        <h3>{sku?.name ?? request.skuId}</h3>
        <span className={`status-chip ${request.status}`}>{STATUS_LABEL[request.status]}</span>
      </div>
      <p className="request-line">
        {formatRange(request.startDate, request.endDate)} · EU {request.bootSizeEu} · {formatUah(request.totalUah)}
      </p>
      <p className="request-line">
        {request.guestName} · {request.phone}
      </p>
      {request.unitId ? <p className="unit-line">Одиниця: {request.unitId}</p> : null}
      {request.notice ? <p className="notice">{request.notice}</p> : null}
      <RequestActions request={request} />
    </article>
  )
}

function useWideStaff(): boolean {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 960px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)')
    const update = () => setWide(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return wide
}

export function StaffPanel() {
  const { data, resetDemoData } = useDemo()
  const [confirmReset, setConfirmReset] = useState(false)
  const wide = useWideStaff()
  const requests = [...data.requests].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))

  return (
    <section className="staff" aria-labelledby="staff-title">
      <div className="staff-head">
        <div>
          <h1 id="staff-title">Заявки</h1>
          <p className="storage-note">
            Заявки й бронювання зберігаються в поточному браузері. Це інтерактивний прототип: облікові записи, оплати,
            надсилання заявок і спільна база для цього показу не використовуються.
          </p>
        </div>
        {confirmReset ? (
          <div className="reset-box">
            <p>Скинути тестові заявки й повернути початкові приклади?</p>
            <div className="actions">
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  resetDemoData()
                  setConfirmReset(false)
                }}
              >
                Так, скинути
              </button>
              <button type="button" className="btn ghost" onClick={() => setConfirmReset(false)}>
                Ні
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn ghost" onClick={() => setConfirmReset(true)}>
            Скинути демодані
          </button>
        )}
      </div>

      {requests.length === 0 ? (
        <div className="empty">
          <p>Заявок ще немає. Залиште тестову заявку в каталозі.</p>
        </div>
      ) : wide ? (
        <div className="staff-table-wrap">
          <table>
              <thead>
                <tr>
                  <th>Комплект</th>
                  <th>Розмір</th>
                  <th>Дати</th>
                  <th>Гість</th>
                  <th>Сума</th>
                  <th>Статус</th>
                  <th>Дії</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => {
                  const sku = findSku(request.skuId)
                  return (
                    <tr key={request.requestId} data-request={request.requestId} data-status={request.status}>
                      <td>
                        {sku?.name ?? request.skuId}
                        {request.unitId ? <span className="unit-line">Одиниця: {request.unitId}</span> : null}
                        {request.notice ? <span className="notice">{request.notice}</span> : null}
                      </td>
                      <td>EU {request.bootSizeEu}</td>
                      <td>{formatRange(request.startDate, request.endDate)}</td>
                      <td>
                        {request.guestName}
                        <span className="unit-line">{request.phone}</span>
                      </td>
                      <td>{formatUah(request.totalUah)}</td>
                      <td>
                        <span className={`status-chip ${request.status}`}>{STATUS_LABEL[request.status]}</span>
                      </td>
                      <td>
                        <RequestActions request={request} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
          </table>
        </div>
      ) : (
        <div className="staff-cards">
          {requests.map((request) => (
            <RequestCard key={request.requestId} request={request} />
          ))}
        </div>
      )}
    </section>
  )
}
