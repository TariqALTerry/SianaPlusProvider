import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import '@/i18n'
import { NetBlock } from './widgets'

// Trip 2026-11-29: 750 after a 75 quiet-time discount, the platform bears half (37.50). The server settles the provider on
// 750 + 37.50 = 787.50, so the commission shown must be 15% of 787.50, not 750 − net.
const money = {
  finalAmount: 750,
  settlementAdjustment: 37.5,
  netAmount: 669.37,
  commissionRate: 0.15,
  baseAmount: 750,
  quotedAmount: null,
  refundedAmount: 0,
  coveredAmount: 0,
  customerPays: 750,
  isSubscriptionCovered: false,
}

describe('NetBlock with the platform share of a discount', () => {
  it('lists the platform share and the commission on the settlement base', () => {
    render(<NetBlock item={money} />)
    expect(screen.getByText('حصة المنصة من الخصم')).toBeInTheDocument()
    expect(screen.getByText(/118[.,٫]13/)).toBeInTheDocument()
    expect(screen.getByText(/669[.,٫]37/)).toBeInTheDocument()
  })

  it('shows no share line when the provider bears the whole discount', () => {
    render(<NetBlock item={{ ...money, settlementAdjustment: 0, netAmount: 637.5 }} />)
    expect(screen.queryByText('حصة المنصة من الخصم')).not.toBeInTheDocument()
    expect(screen.getByText(/112[.,٫]50/)).toBeInTheDocument()
  })
})
