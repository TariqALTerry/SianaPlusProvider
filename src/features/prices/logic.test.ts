import { describe, expect, it } from 'vitest'
import type { ProviderPriceRowResponse } from '@/api/types'
import { changedItems, lineKey, parsePrice } from './logic'

const row = (over: Partial<ProviderPriceRowResponse>): ProviderPriceRowResponse =>
  ({ serviceId: 's1', city: 'الرياض', district: null, price: null, unitNote: null, note: null, ...over }) as ProviderPriceRowResponse

describe('prices logic', () => {
  it('reads a typed price: empty clears, Arabic digits work, zero and text are invalid', () => {
    expect(parsePrice('')).toBeNull()
    expect(parsePrice(' ١٤٠ ')).toBe(140)
    expect(parsePrice('1,250.5')).toBe(1250.5)
    expect(parsePrice('0')).toBeNaN()
    expect(parsePrice('abc')).toBeNaN()
  })

  it('sends only the lines whose price really changed', () => {
    const rows = [row({ price: 140 }), row({ district: 'النرجس' }), row({ serviceId: 's2', price: 60 })]
    const edits = { [lineKey(rows[0])]: '140', [lineKey(rows[1])]: '150', [lineKey(rows[2])]: '' }
    expect(changedItems(edits, rows)).toEqual([
      { serviceId: 's1', city: 'الرياض', district: 'النرجس', price: 150, unitNote: null, note: null },
      { serviceId: 's2', city: 'الرياض', district: null, price: null, unitNote: null, note: null },
    ])
  })
})
