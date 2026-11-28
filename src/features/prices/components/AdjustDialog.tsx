import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ProviderPriceAreaResponse, ProviderPriceCategoryResponse } from '@/api/types'
import { ActionDialog } from '@/components/ActionDialog'
import { Input, Select } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { useAction } from '@/hooks/useAction'
import { pricesApi, pricesKeys } from '../api'
import '../i18n'

/** «زيادة جماعية %»: a percent on the prices already given, on all of them or one category or city. */
export function AdjustDialog({
  open,
  onOpenChange,
  categories,
  areas,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  categories: readonly ProviderPriceCategoryResponse[]
  areas: readonly ProviderPriceAreaResponse[]
}) {
  const { t } = useTranslation('prices')
  const [percent, setPercent] = useState('')
  const [scope, setScope] = useState('')

  useEffect(() => {
    if (open) {
      setPercent('')
      setScope('')
    }
  }, [open])

  const cities = [...new Set(areas.map((a) => a.city))]
  const value = Number(percent.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))))
  const valid = percent.trim() !== '' && Number.isFinite(value) && value !== 0 && value >= -90 && value <= 500

  const adjust = useAction({
    mutationFn: () =>
      pricesApi.adjust({
        percent: value,
        categoryId: scope.startsWith('c:') ? scope.slice(2) : null,
        city: scope.startsWith('a:') ? scope.slice(2) : null,
      }),
    invalidate: [pricesKeys.all],
    success: (r) => t('adjust.done', { count: r.updated }),
    onSuccess: () => onOpenChange(false),
  })

  return (
    <ActionDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('adjust.title')}
      description={t('adjust.hint')}
      confirmLabel={t('actions.adjust')}
      submitting={adjust.isPending}
      submitDisabled={!valid}
      error={adjust.error}
      onSubmit={() => adjust.mutate()}
    >
      <Field label={t('adjust.percent')} htmlFor="prices-adjust-percent" required>
        <Input id="prices-adjust-percent" inputMode="decimal" dir="ltr" className="ltr-nums w-32" value={percent} onChange={(e) => setPercent(e.target.value)} placeholder="10" />
      </Field>
      <Field label={t('adjust.scope')} htmlFor="prices-adjust-scope">
        <Select id="prices-adjust-scope" value={scope} onChange={(e) => setScope(e.target.value)}>
          <option value="">{t('adjust.scopeAll')}</option>
          {categories.map((c) => (
            <option key={c.id} value={`c:${c.id}`}>
              {c.nameAr}
            </option>
          ))}
          {cities.map((c) => (
            <option key={c} value={`a:${c}`}>
              {c}
            </option>
          ))}
        </Select>
      </Field>
    </ActionDialog>
  )
}
