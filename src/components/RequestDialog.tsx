import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { demoConfig, findSku } from '../config/demo.ts'
import { inclusiveDays } from '../domain/dates.ts'
import { dayWord, formatRange, formatUah } from '../domain/format.ts'
import { useDemo } from '../state/DemoContext.tsx'

export function RequestDialog({ skuId, onClose }: { skuId: string; onClose: () => void }) {
  const sku = findSku(skuId)
  const { filters, createRequest } = useDemo()
  const titleId = useId()
  const nameRef = useRef<HTMLInputElement>(null)
  const [snapshot] = useState(() => ({ start: filters.start, end: filters.end }))
  const [guestName, setGuestName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    nameRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!sku) return null

  const days = inclusiveDays(snapshot.start, snapshot.end)
  const total = sku.pricePerDay * days

  const fillTestData = () => {
    setGuestName(demoConfig.testGuest.name)
    setPhone(demoConfig.testGuest.phone)
    setError('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!guestName.trim() || !phone.trim()) {
      setError('Вкажіть ім’я і телефон.')
      return
    }
    const result = createRequest({
      skuId: sku.skuId,
      startDate: snapshot.start,
      endDate: snapshot.end,
      guestName,
      phone,
    })
    if (!result.ok) {
      setError(result.message)
      return
    }
    setError('')
    setDone(true)
  }

  return (
    <div className="modal-root">
      <button type="button" className="backdrop" aria-label="Закрити" onClick={onClose} />
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        {done ? (
          <div className="success-block">
            <h2 id={titleId}>Тестову заявку створено. Очікує підтвердження прокату</h2>
            <p>Залишок у каталозі зміниться лише після підтвердження в режимі працівника.</p>
            <button type="button" className="btn primary" onClick={onClose}>
              До каталогу
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 id={titleId}>Тестова заявка</h2>
            <dl className="summary">
              <div>
                <dt>Комплект</dt>
                <dd>{sku.name}</dd>
              </div>
              <div>
                <dt>Дати</dt>
                <dd>
                  {formatRange(snapshot.start, snapshot.end)} · {days} {dayWord(days)}
                </dd>
              </div>
              <div>
                <dt>Розмір</dt>
                <dd>EU {sku.bootSizeEu}</dd>
              </div>
              <div>
                <dt>Сума</dt>
                <dd>{formatUah(total)}</dd>
              </div>
            </dl>
            <label className="field">
              <span>Ім’я</span>
              <input
                ref={nameRef}
                value={guestName}
                autoComplete="off"
                onChange={(event) => setGuestName(event.target.value)}
              />
            </label>
            <label className="field">
              <span>Телефон</span>
              <input
                type="tel"
                value={phone}
                autoComplete="off"
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            <div className="form-actions">
              <button type="button" className="btn ghost" onClick={fillTestData}>
                Підставити тестові дані
              </button>
              <button type="submit" className="btn primary">
                Залишити заявку
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
