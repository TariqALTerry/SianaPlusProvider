import { Info } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { JoinCategoryOption } from '@/api/types'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useJoinLanguage } from '../language'
import { localName, type FieldErrors, type PriceDraft } from '../logic'
import { bigInput, FieldError, Pill } from './Kit'

/**
 * Step 5, optional (note 96): up to three of the services picked on step 2, each with the applicant's usual price in
 * riyals. Information for the team only: it never changes a price on the platform.
 */
export function StepPrices({
  categories,
  serviceIds,
  drafts,
  onChange,
  max,
  errors,
}: {
  categories: JoinCategoryOption[]
  serviceIds: string[]
  drafts: PriceDraft[]
  onChange: (drafts: PriceDraft[]) => void
  max: number
  errors: FieldErrors
}) {
  const { t } = useTranslation('join')
  const { lang } = useJoinLanguage()

  // The applicant's own services, in the catalog's order, with their names.
  const offered = useMemo(() => {
    const picked = new Set(serviceIds)
    return categories.flatMap((c) => c.services.filter((s) => picked.has(s.id)).map((s) => ({ id: s.id, name: localName(lang, s.nameAr, s.nameEn) })))
  }, [categories, serviceIds, lang])
  const nameOf = (id: string) => offered.find((s) => s.id === id)?.name ?? ''

  const chosen = new Set(drafts.map((d) => d.serviceId))
  const full = drafts.length >= max
  const toggle = (id: string) => {
    if (chosen.has(id)) onChange(drafts.filter((d) => d.serviceId !== id))
    else if (!full) onChange([...drafts, { serviceId: id, price: '' }])
  }
  const setPrice = (id: string, price: string) => onChange(drafts.map((d) => (d.serviceId === id ? { ...d, price } : d)))

  return (
    <div className="space-y-5">
      <p className="flex items-start gap-2 rounded-lg bg-primary-soft px-3 py-2.5 text-sm text-primary">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden /> {t('prices.infoOnly')}
      </p>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">
          {t('prices.pick', { max })} <span className="text-muted-foreground tabular">({t('prices.count', { count: drafts.length, max })})</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {offered.map((s) => (
            <Pill
              key={s.id}
              selected={chosen.has(s.id)}
              onClick={() => toggle(s.id)}
              className={cn(full && !chosen.has(s.id) && 'opacity-50')}
            >
              {s.name}
            </Pill>
          ))}
        </div>
        {full && <p className="text-xs text-muted-foreground">{t('prices.full', { max })}</p>}
        <FieldError message={errors.prices} />
      </fieldset>

      {drafts.length > 0 && (
        <div className="space-y-3">
          {drafts.map((d, i) => {
            const id = `join-price-${d.serviceId}`
            const error = errors[`prices[${i}].price`] ?? errors[`prices[${i}].serviceId`]
            return (
              <Field key={d.serviceId} label={nameOf(d.serviceId)} htmlFor={id} error={error}>
                <div className="relative">
                  <Input
                    id={id}
                    dir="ltr"
                    inputMode="decimal"
                    className={cn(bigInput, 'pr-14 font-latin tabular')}
                    maxLength={10}
                    placeholder={t('prices.example')}
                    value={d.price}
                    onChange={(e) => setPrice(d.serviceId, e.target.value)}
                    aria-invalid={Boolean(error)}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">{t('prices.riyal')}</span>
                </div>
              </Field>
            )
          })}
        </div>
      )}
    </div>
  )
}
