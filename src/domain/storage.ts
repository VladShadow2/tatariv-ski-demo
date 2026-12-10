import { demoConfig } from '../config/demo.ts'
import { isIsoDate, kyivToday, addCalendarDays } from './dates.ts'
import type { Booking, Persisted, RentalRequest, RequestStatus } from './types.ts'

export const STORAGE_KEY = 'tatariv-ski-rental-demo-v1'

const STATUSES = new Set<RequestStatus>(['pending', 'confirmed', 'rejected', 'cancelled'])

export function buildSeedBookings(anchorDate: string): Booking[] {
  const bookings: Booking[] = []
  for (const sku of demoConfig.catalog) {
    for (const unit of sku.units) {
      if (!unit.seed) continue
      bookings.push({
        bookingId: `seed-${unit.unitId}`,
        skuId: sku.skuId,
        unitId: unit.unitId,
        startDate: addCalendarDays(anchorDate, unit.seed.startOffset),
        endDate: addCalendarDays(anchorDate, unit.seed.endOffset),
      })
    }
  }
  return bookings
}

export function freshState(anchorDate = kyivToday()): Persisted {
  return {
    anchorDate,
    bookings: buildSeedBookings(anchorDate),
    requests: [],
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function readBooking(value: unknown): Booking | null {
  if (!isRecord(value)) return null
  const { bookingId, skuId, unitId, startDate, endDate, requestId } = value
  if (typeof bookingId !== 'string' || typeof skuId !== 'string' || typeof unitId !== 'string') return null
  if (typeof startDate !== 'string' || typeof endDate !== 'string') return null
  if (!isIsoDate(startDate) || !isIsoDate(endDate) || startDate > endDate) return null
  return {
    bookingId,
    skuId,
    unitId,
    startDate,
    endDate,
    requestId: typeof requestId === 'string' ? requestId : undefined,
  }
}

function readRequest(value: unknown): RentalRequest | null {
  if (!isRecord(value)) return null
  const status = value.status
  if (typeof value.requestId !== 'string' || typeof value.skuId !== 'string') return null
  if (typeof value.startDate !== 'string' || typeof value.endDate !== 'string') return null
  if (!isIsoDate(value.startDate) || !isIsoDate(value.endDate)) return null
  if (typeof status !== 'string' || !STATUSES.has(status as RequestStatus)) return null
  if (typeof value.guestName !== 'string' || typeof value.phone !== 'string') return null
  if (typeof value.totalUah !== 'number' || typeof value.dayCount !== 'number') return null
  if (typeof value.bootSizeEu !== 'number' || typeof value.createdAt !== 'string') return null
  return {
    requestId: value.requestId,
    skuId: value.skuId,
    startDate: value.startDate,
    endDate: value.endDate,
    bootSizeEu: value.bootSizeEu,
    guestName: value.guestName,
    phone: value.phone,
    totalUah: value.totalUah,
    dayCount: value.dayCount,
    status: status as RequestStatus,
    unitId: typeof value.unitId === 'string' ? value.unitId : undefined,
    createdAt: value.createdAt,
    notice: typeof value.notice === 'string' ? value.notice : undefined,
  }
}

function sanitize(value: unknown): Persisted | null {
  if (!isRecord(value) || typeof value.anchorDate !== 'string' || !isIsoDate(value.anchorDate)) return null
  if (!Array.isArray(value.bookings) || !Array.isArray(value.requests)) return null
  return {
    anchorDate: value.anchorDate,
    bookings: value.bookings.map(readBooking).filter((booking): booking is Booking => booking !== null),
    requests: value.requests.map(readRequest).filter((request): request is RentalRequest => request !== null),
  }
}

function isUntouchedSeed(state: Persisted): boolean {
  return state.requests.length === 0 && state.bookings.every((booking) => booking.bookingId.startsWith('seed-'))
}

export function loadState(): Persisted {
  const today = kyivToday()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return freshState(today)
    const parsed: unknown = JSON.parse(raw)
    const stored = sanitize(parsed)
    if (!stored) return freshState(today)
    if (stored.anchorDate !== today && isUntouchedSeed(stored)) return freshState(today)
    return stored
  } catch {
    return freshState(today)
  }
}

export function saveState(state: Persisted): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
