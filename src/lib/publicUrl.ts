export function publicUrl(path: string): string {
  const trimmed = path.trim()
  if (!trimmed) return ''
  if (/^(https?:|data:|blob:)/.test(trimmed)) return trimmed
  const base = import.meta.env.BASE_URL
  return `${base}${trimmed.replace(/^\//, '')}`
}
