const money = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 })

export function formatUah(amount: number): string {
  return `${money.format(amount)} грн`
}

export function formatIsoDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

const MONTHS = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
]

export function formatRange(start: string, end: string): string {
  return `${formatIsoDate(start)} – ${formatIsoDate(end)}`
}

export function formatPeriod(start: string, end: string, days: number): string {
  const [, startMonth, startDay] = start.split('-').map(Number)
  const [endYear, endMonth, endDay] = end.split('-').map(Number)
  const [startYear] = start.split('-').map(Number)
  const length = `${days} ${dayWord(days)}`
  if (start === end) return `${startDay} ${MONTHS[startMonth - 1]} · ${length}`
  if (startYear === endYear && startMonth === endMonth) {
    return `${startDay}–${endDay} ${MONTHS[startMonth - 1]} · ${length}`
  }
  if (startYear === endYear) {
    return `${startDay} ${MONTHS[startMonth - 1]} – ${endDay} ${MONTHS[endMonth - 1]} · ${length}`
  }
  return `${formatIsoDate(start)} – ${formatIsoDate(end)} · ${length}`
}

export function dayWord(count: number): string {
  const abs = Math.abs(count)
  const lastTwo = abs % 100
  const last = abs % 10
  if (last === 1 && lastTwo !== 11) return 'день'
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'дні'
  return 'днів'
}
