export function text(value: unknown): string {
  return value === null || value === undefined ? '' : String(value)
}

export function formatCompactCount(value: unknown): string {
  const number = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(number)) return ''
  if (number >= 100_000_000) return `${(number / 100_000_000).toFixed(1)} 亿`
  if (number >= 10_000) return `${(number / 10_000).toFixed(1)} 万`
  return String(Math.round(number))
}

export function formatPrice(value: unknown, currency = '¥'): string {
  const number = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(number)) return text(value)
  return `${currency}${new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(number)}`
}
