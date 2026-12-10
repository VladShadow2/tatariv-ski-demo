export type RequestStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled'

export interface Booking {
  bookingId: string
  skuId: string
  unitId: string
  startDate: string
  endDate: string
  requestId?: string
}

export interface RentalRequest {
  requestId: string
  skuId: string
  startDate: string
  endDate: string
  bootSizeEu: number
  guestName: string
  phone: string
  totalUah: number
  dayCount: number
  status: RequestStatus
  unitId?: string
  createdAt: string
  notice?: string
}

export interface Persisted {
  anchorDate: string
  bookings: Booking[]
  requests: RentalRequest[]
}
