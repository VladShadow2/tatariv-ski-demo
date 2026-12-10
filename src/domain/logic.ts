import { findSku } from '../config/demo.ts'
import { inclusiveDays, rangesOverlap } from './dates.ts'
import type { Booking, Persisted, RentalRequest } from './types.ts'

export const CONFIRM_BUSY_NOTICE =
  'Підтвердження не виконано: на ці дати вже немає вільного комплекту. Заявка лишається в очікуванні.'

export function freeUnitIds(unitIds: readonly string[], bookings: readonly Booking[], start: string, end: string): string[] {
  return unitIds.filter(
    (unitId) => !bookings.some((booking) => booking.unitId === unitId && rangesOverlap(booking.startDate, booking.endDate, start, end)),
  )
}

export interface CreateRequestInput {
  skuId: string
  startDate: string
  endDate: string
  guestName: string
  phone: string
}

export function tryCreateRequest(
  state: Persisted,
  input: CreateRequestInput,
  requestId: string,
  nowIso: string,
): { state: Persisted; error?: string } {
  if (state.requests.some((request) => request.requestId === requestId)) {
    return { state }
  }
  const sku = findSku(input.skuId)
  if (!sku) return { state, error: 'Комплект не знайдено.' }
  const free = freeUnitIds(
    sku.units.map((unit) => unit.unitId),
    state.bookings,
    input.startDate,
    input.endDate,
  )
  if (free.length === 0) {
    return { state, error: 'Цей комплект уже зайнятий на вибрані дати.' }
  }
  const dayCount = inclusiveDays(input.startDate, input.endDate)
  const request: RentalRequest = {
    requestId,
    skuId: sku.skuId,
    startDate: input.startDate,
    endDate: input.endDate,
    bootSizeEu: sku.bootSizeEu,
    guestName: input.guestName.trim(),
    phone: input.phone.trim(),
    totalUah: sku.pricePerDay * dayCount,
    dayCount,
    status: 'pending',
    createdAt: nowIso,
  }
  return { state: { ...state, requests: [request, ...state.requests] } }
}

export function tryConfirm(state: Persisted, requestId: string): Persisted {
  const request = state.requests.find((item) => item.requestId === requestId)
  if (!request || request.status !== 'pending') return state
  if (state.bookings.some((booking) => booking.requestId === requestId)) return state
  const sku = findSku(request.skuId)
  const free = sku
    ? freeUnitIds(
        sku.units.map((unit) => unit.unitId),
        state.bookings,
        request.startDate,
        request.endDate,
      )
    : []
  if (free.length === 0) {
    return {
      ...state,
      requests: state.requests.map((item) => (item.requestId === requestId ? { ...item, notice: CONFIRM_BUSY_NOTICE } : item)),
    }
  }
  const unitId = free[0]
  return {
    ...state,
    bookings: [
      ...state.bookings,
      {
        bookingId: `book-${requestId}`,
        skuId: request.skuId,
        unitId,
        startDate: request.startDate,
        endDate: request.endDate,
        requestId,
      },
    ],
    requests: state.requests.map((item) =>
      item.requestId === requestId ? { ...item, status: 'confirmed', unitId, notice: undefined } : item,
    ),
  }
}

export function tryReject(state: Persisted, requestId: string): Persisted {
  return {
    ...state,
    requests: state.requests.map((item) =>
      item.requestId === requestId && item.status === 'pending'
        ? { ...item, status: 'rejected', notice: undefined }
        : item,
    ),
  }
}

export function tryCancel(state: Persisted, requestId: string): Persisted {
  const request = state.requests.find((item) => item.requestId === requestId)
  if (!request || request.status !== 'confirmed') return state
  return {
    ...state,
    bookings: state.bookings.filter((booking) => booking.requestId !== requestId),
    requests: state.requests.map((item) =>
      item.requestId === requestId ? { ...item, status: 'cancelled', unitId: undefined, notice: undefined } : item,
    ),
  }
}
