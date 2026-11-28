import type { ProviderPriceInput, ProviderPriceRowResponse } from '@/api/types'

/** One line of «أسعاري»: a service in a city, or one district of it. */
export const lineKey = (r: Pick<ProviderPriceRowResponse, 'serviceId' | 'city' | 'district'>) => `${r.serviceId}|${r.city}|${r.district ?? ''}`

/** Days after which a price is shown as old: the market moves, and the study should read recent prices. */
export const STALE_AFTER_DAYS = 90

/** A typed price: empty = cleared (null), otherwise a positive number (Arabic digits and comma allowed); NaN = invalid. */
export function parsePrice(text: string): number | null {
  const normalized = text
    .trim()
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace('٫', '.')
    .replace(/,/g, '')
  if (normalized === '') return null
  const value = Number(normalized)
  return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : Number.NaN
}

/** The edits that differ from the saved price, as save lines. Invalid entries are left out (the field shows the error). */
export function changedItems(edits: Record<string, string>, rows: readonly ProviderPriceRowResponse[]): ProviderPriceInput[] {
  const out: ProviderPriceInput[] = []
  for (const row of rows) {
    const text = edits[lineKey(row)]
    if (text === undefined) continue
    const price = parsePrice(text)
    if (Number.isNaN(price) || price === (row.price ?? null)) continue
    out.push({ serviceId: row.serviceId, city: row.city, district: row.district ?? null, price, unitNote: row.unitNote ?? null, note: row.note ?? null })
  }
  return out
}
