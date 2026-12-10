import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { kyivToday, addCalendarDays, isIsoDate } from '../domain/dates.ts'
import { tryCancel, tryConfirm, tryCreateRequest, tryReject, type CreateRequestInput } from '../domain/logic.ts'
import { freshState, loadState, saveState } from '../domain/storage.ts'
import type { Persisted } from '../domain/types.ts'

export type ViewMode = 'catalog' | 'staff'
export type SizeFilter = 'all' | number

export interface Filters {
  start: string
  end: string
  category: string
  size: SizeFilter
}

interface DemoContextValue {
  view: ViewMode
  setView: (view: ViewMode) => void
  filters: Filters
  setStart: (value: string) => void
  setEnd: (value: string) => void
  setCategory: (value: string) => void
  setSize: (value: SizeFilter) => void
  resetFilters: () => void
  data: Persisted
  createRequest: (input: CreateRequestInput) => { ok: true } | { ok: false; message: string }
  confirmRequest: (requestId: string) => void
  rejectRequest: (requestId: string) => void
  cancelRequest: (requestId: string) => void
  resetDemoData: () => void
}

const DemoContext = createContext<DemoContextValue | null>(null)

function defaultFilters(): Filters {
  const start = kyivToday()
  return {
    start,
    end: addCalendarDays(start, 1),
    category: 'all',
    size: 'all',
  }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ViewMode>('catalog')
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [data, setData] = useState<Persisted>(loadState)

  useEffect(() => {
    saveState(data)
  }, [data])

  const setStart = (value: string) => {
    if (!isIsoDate(value)) return
    setFilters((current) => ({
      ...current,
      start: value,
      end: value > current.end ? value : current.end,
    }))
  }

  const setEnd = (value: string) => {
    if (!isIsoDate(value)) return
    setFilters((current) => ({
      ...current,
      end: value < current.start ? current.start : value,
    }))
  }

  const setCategory = (value: string) => {
    setFilters((current) => ({ ...current, category: value }))
  }

  const setSize = (value: SizeFilter) => {
    setFilters((current) => ({ ...current, size: value }))
  }

  const resetFilters = () => {
    setFilters((current) => ({ ...current, category: 'all', size: 'all' }))
  }

  const createRequest = (input: CreateRequestInput) => {
    const requestId = crypto.randomUUID()
    const nowIso = new Date().toISOString()
    let result: { ok: true } | { ok: false; message: string } = {
      ok: false,
      message: 'Не вдалося створити заявку.',
    }
    setData((current) => {
      const next = tryCreateRequest(current, input, requestId, nowIso)
      if (next.error) {
        result = { ok: false, message: next.error }
        return current
      }
      result = { ok: true }
      return next.state
    })
    return result
  }

  const confirmRequest = (requestId: string) => {
    setData((current) => tryConfirm(current, requestId))
  }

  const rejectRequest = (requestId: string) => {
    setData((current) => tryReject(current, requestId))
  }

  const cancelRequest = (requestId: string) => {
    setData((current) => tryCancel(current, requestId))
  }

  const resetDemoData = () => {
    setData(freshState(kyivToday()))
  }

  return (
    <DemoContext.Provider
      value={{
        view,
        setView,
        filters,
        setStart,
        setEnd,
        setCategory,
        setSize,
        resetFilters,
        data,
        createRequest,
        confirmRequest,
        rejectRequest,
        cancelRequest,
        resetDemoData,
      }}
    >
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo(): DemoContextValue {
  const context = useContext(DemoContext)
  if (!context) throw new Error('useDemo має бути всередині DemoProvider')
  return context
}
