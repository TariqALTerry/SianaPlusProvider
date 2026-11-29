import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { ErrorState, Spinner } from '@/components/States'
import { Card } from '@/components/ui/card'
import type { PriceTrailLine } from '@/api/types'
import { useLang } from '@/hooks/useLang'
import { formatMoney } from '@/lib/format'
import { cn } from '@/lib/utils'
import { workApi, workKeys } from '../api'

const TOTALS = new Set(['servicePrice', 'providerNet'])

/**
 * «سجل السعر» (AREA-PRICE-BOOK-PROVIDER-PLATFORM-PROMPT): how the item's price was made and the organization's net after
 * commission. The customer's own lines stay out; only what the platform paid for them is shown, since it is not taken from the net.
 */
export function PriceTrailTab({ itemId }: { itemId: string }) {
  const { t } = useTranslation('work')
  const { lang } = useLang()
  const query = useQuery({
    queryKey: workKeys.priceTrail(itemId),
    queryFn: ({ signal }) => workApi.priceTrail(itemId, signal),
  })

  if (query.isPending) return <Spinner />
  if (query.isError || !query.data) return <ErrorState error={query.error} onRetry={() => query.refetch()} compact />
  const trail = query.data

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h3 className="border-b px-4 py-3 text-sm font-semibold">{t('detail.priceTrail.price')}</h3>
        <Lines lines={trail.priceLines} />
      </Card>
      <Card>
        <h3 className="border-b px-4 py-3 text-sm font-semibold">{t('detail.priceTrail.provider')}</h3>
        <Lines lines={trail.providerLines} />
        {trail.platformFunded > 0 && (
          <p className="border-t px-4 py-2.5 text-xs text-muted-foreground">
            {t('detail.priceTrail.platformFunded')}: <span className="tabular ltr-nums">{formatMoney(trail.platformFunded, lang, false)}</span>
          </p>
        )}
      </Card>
    </div>
  )
}

function Lines({ lines }: { lines: PriceTrailLine[] }) {
  const { t } = useTranslation('work')
  const { lang, pick } = useLang()
  return (
    <ul>
      {lines.map((l, i) => (
        <li
          key={`${l.key}-${i}`}
          className={cn('flex items-start justify-between gap-3 border-b px-4 py-2.5 text-sm last:border-0', TOTALS.has(l.key) && 'bg-tone-success-soft font-semibold')}
        >
          <span className="min-w-0">
            {pick(l.labelAr, l.labelEn)}
            {(l.detailAr || l.kind !== 'Amount') && (
              <span className="block text-xs font-normal text-muted-foreground">
                {[l.detailAr, l.kind !== 'Amount' ? t(`detail.priceTrail.paidBy.${l.paidBy}`) : null].filter(Boolean).join(' · ')}
              </span>
            )}
          </span>
          <span className={cn('tabular ltr-nums whitespace-nowrap', l.kind === 'Subtract' && 'text-tone-danger')}>
            {l.kind === 'Add' ? '+' : ''}
            {formatMoney(l.amount, lang, false)}
          </span>
        </li>
      ))}
    </ul>
  )
}
