import assert from 'node:assert/strict'
import { addCalendarDays, inclusiveDays, rangesOverlap } from '../src/domain/dates.ts'
import { freeUnitIds, tryCancel, tryConfirm, tryCreateRequest } from '../src/domain/logic.ts'
import { freshState } from '../src/domain/storage.ts'
import type { Persisted } from '../src/domain/types.ts'

assert.equal(inclusiveDays('2026-12-12', '2026-12-14'), 3)
assert.equal(inclusiveDays('2026-12-12', '2026-12-12'), 1)
assert.equal(inclusiveDays('2026-03-28', '2026-03-30'), 3)
assert.equal(addCalendarDays('2026-12-31', 1), '2027-01-01')
assert.equal(rangesOverlap('2026-12-10', '2026-12-11', '2026-12-11', '2026-12-11'), true)
assert.equal(rangesOverlap('2026-12-10', '2026-12-10', '2026-12-11', '2026-12-11'), false)
assert.equal(rangesOverlap('2026-12-10', '2026-12-12', '2026-12-12', '2026-12-14'), true)

const state = freshState('2026-12-10')
const start = '2026-12-10'
const end = '2026-12-11'

function free(skuUnits: string[], current: Persisted = state): number {
  return freeUnitIds(skuUnits, current.bookings, start, end).length
}

assert.equal(free(['redster-1', 'redster-2', 'redster-3']), 2)
assert.equal(free(['burton-1', 'burton-2']), 1)
assert.equal(free(['head-kids-1', 'head-kids-2']), 0)
assert.equal(free(['salomon-1', 'salomon-2']), 2)
assert.equal(free(['experience-1']), 0)
assert.equal(freeUnitIds(['salomon-1', 'salomon-2'], state.bookings, '2026-12-17', '2026-12-19').length, 1)
assert.equal(freeUnitIds(['rossignol-1', 'rossignol-2'], state.bookings, '2026-12-11', '2026-12-11').length, 2)
assert.equal(freeUnitIds(['experience-1'], state.bookings, '2026-12-12', '2026-12-14').length, 0)
assert.equal(freeUnitIds(['redster-1', 'redster-2', 'redster-3'], state.bookings, '2026-12-12', '2026-12-14').length, 3)

const created = tryCreateRequest(
  state,
  { skuId: 'redster', startDate: start, endDate: end, guestName: 'Олена', phone: '+380501112233' },
  'req-1',
  '2026-12-10T10:00:00.000Z',
)
assert.equal(created.error, undefined)
assert.equal(free(['redster-1', 'redster-2', 'redster-3'], created.state), 2)

const confirmed = tryConfirm(created.state, 'req-1')
assert.equal(confirmed.requests[0]?.status, 'confirmed')
assert.equal(free(['redster-1', 'redster-2', 'redster-3'], confirmed), 1)

const cancelled = tryCancel(confirmed, 'req-1')
assert.equal(cancelled.requests[0]?.status, 'cancelled')
assert.equal(free(['redster-1', 'redster-2', 'redster-3'], cancelled), 2)

let burton = state
for (const id of ['req-a', 'req-b']) {
  const next = tryCreateRequest(
    burton,
    { skuId: 'burton', startDate: start, endDate: end, guestName: 'Тест', phone: '050' },
    id,
    '2026-12-10T10:00:00.000Z',
  )
  assert.equal(next.error, undefined)
  burton = next.state
}
burton = tryConfirm(burton, 'req-a')
burton = tryConfirm(burton, 'req-b')
const statuses = Object.fromEntries(burton.requests.map((request) => [request.requestId, request.status]))
assert.equal(statuses['req-a'], 'confirmed')
assert.equal(statuses['req-b'], 'pending')
assert.match(burton.requests.find((request) => request.requestId === 'req-b')?.notice ?? '', /немає вільного/)
assert.equal(free(['burton-1', 'burton-2'], burton), 0)
const units = burton.bookings.filter((booking) => booking.requestId === 'req-a' || booking.requestId === 'req-b')
assert.equal(units.length, 1)

console.log('logic ok')
