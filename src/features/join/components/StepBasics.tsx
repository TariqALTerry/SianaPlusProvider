import { Building2, Wrench } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ProviderType } from '@/api/types'
import { PhoneField } from '@/components/PhoneField'
import { Input, Select } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { isPilotCity, type FieldErrors } from '../logic'
import { bigInput, FieldError } from './Kit'

export interface BasicsDraft {
  fullName: string
  /** The 9 local digits. */
  phone: string
  type: ProviderType | null
  companyName: string
  /** One of `config.cities`, or '' when another city is typed. */
  city: string
  otherCity: string
  useOtherCity: boolean
}

export function basicsCity(draft: BasicsDraft): string {
  return (draft.useOtherCity ? draft.otherCity : draft.city).trim()
}

const TYPES: Array<{ value: ProviderType; icon: typeof Building2; title: 'company' | 'individual'; hint: 'companyHint' | 'individualHint' }> = [
  { value: 'Company', icon: Building2, title: 'company', hint: 'companyHint' },
  { value: 'IndependentTechnician', icon: Wrench, title: 'individual', hint: 'individualHint' },
]

/** Step 1 (note 92): every field is required; a city other than Riyadh goes on the waiting list, not a refusal. */
export function StepBasics({
  draft,
  onChange,
  cities,
  errors,
  savedType,
}: {
  draft: BasicsDraft
  onChange: (draft: BasicsDraft) => void
  cities: string[]
  errors: FieldErrors
  /** The type already saved: changing it resets step 4 on the server. */
  savedType: ProviderType | null
}) {
  const { t } = useTranslation('join')
  const set = (patch: Partial<BasicsDraft>) => onChange({ ...draft, ...patch })
  const city = basicsCity(draft)
  const OTHER = '__other__'

  return (
    <div className="space-y-5">
      <Field label={t('basics.fullName')} htmlFor="join-name" required error={errors.fullName}>
        <Input
          id="join-name"
          className={bigInput}
          autoComplete="name"
          maxLength={150}
          value={draft.fullName}
          onChange={(e) => set({ fullName: e.target.value })}
          aria-invalid={Boolean(errors.fullName)}
        />
      </Field>

      <Field label={t('basics.phone')} htmlFor="join-phone" required hint={t('basics.phoneHint')} error={errors.phone}>
        <PhoneField
          id="join-phone"
          className="h-12"
          value={draft.phone}
          onChange={(phone) => set({ phone })}
          aria-invalid={Boolean(errors.phone)}
        />
      </Field>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">
          {t('basics.type')} <span className="text-destructive" aria-hidden>*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2" role="radiogroup">
          {TYPES.map(({ value, icon: Icon, title, hint }) => {
            const on = draft.type === value
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => set({ type: value })}
                className={cn(
                  'flex min-h-[5.5rem] flex-col items-start gap-1 rounded-xl border p-3 text-start transition-colors',
                  on ? 'border-primary bg-primary-soft' : 'border-input bg-surface hover:bg-muted',
                  errors.type && !draft.type && 'border-destructive',
                )}
              >
                <Icon className={cn('size-5', on ? 'text-primary' : 'text-muted-foreground')} aria-hidden />
                <span className="font-semibold">{t(`basics.${title}`)}</span>
                <span className="text-xs text-muted-foreground">{t(`basics.${hint}`)}</span>
              </button>
            )
          })}
        </div>
        <FieldError message={errors.type} />
        {savedType && draft.type && draft.type !== savedType && <p className="text-xs text-tone-waiting">{t('basics.typeChangeNote')}</p>}
      </fieldset>

      {draft.type === 'Company' && (
        <Field label={t('basics.companyName')} htmlFor="join-company" required error={errors.companyName}>
          <Input
            id="join-company"
            className={bigInput}
            autoComplete="organization"
            maxLength={200}
            value={draft.companyName}
            onChange={(e) => set({ companyName: e.target.value })}
            aria-invalid={Boolean(errors.companyName)}
          />
        </Field>
      )}

      <Field label={t('basics.city')} htmlFor="join-city" required error={draft.useOtherCity ? undefined : errors.city}>
        <Select
          id="join-city"
          className={bigInput}
          value={draft.useOtherCity ? OTHER : draft.city}
          onChange={(e) =>
            e.target.value === OTHER ? set({ useOtherCity: true }) : set({ useOtherCity: false, city: e.target.value })
          }
        >
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          <option value={OTHER}>{t('basics.otherCity')}</option>
        </Select>
      </Field>

      {draft.useOtherCity && (
        <Field label={t('basics.otherCityName')} htmlFor="join-other-city" required error={errors.city}>
          <Input
            id="join-other-city"
            className={bigInput}
            maxLength={100}
            value={draft.otherCity}
            onChange={(e) => set({ otherCity: e.target.value })}
            aria-invalid={Boolean(errors.city)}
          />
        </Field>
      )}

      {city && !isPilotCity(city) && (
        <p className="rounded-lg border border-tone-waiting/30 bg-tone-waiting-soft px-3 py-2.5 text-sm text-tone-waiting">{t('basics.waitlist')}</p>
      )}
    </div>
  )
}
