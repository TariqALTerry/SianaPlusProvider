import { Plus, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { JoinCapacityRequest, ProviderJoinResidency, ProviderType } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { enumLabel } from '@/i18n/enums'
import { useLang } from '@/hooks/useLang'
import { cn } from '@/lib/utils'
import { WEEK_DAYS, wholeNumber, type FieldErrors } from '../logic'
import { bigInput, FieldError, Pill, YesNo } from './Kit'

export interface TechnicianDraft {
  name: string
  phone: string
  specialty: string
}

export interface CapacityDraft {
  techniciansCount: string
  hasWorkshop: boolean | null
  workshopAddress: string
  hasTransportVehicle: boolean | null
  technicians: TechnicianDraft[]
  yearsOfExperience: string
  hasTools: boolean | null
  hasCar: boolean | null
  residency: ProviderJoinResidency | null
  worksWithCompany: boolean | null
  employerName: string
  workDays: number[]
  workFrom: string
  workTo: string
}

export const EMPTY_CAPACITY: CapacityDraft = {
  techniciansCount: '',
  hasWorkshop: null,
  workshopAddress: '',
  hasTransportVehicle: null,
  technicians: [],
  yearsOfExperience: '',
  hasTools: null,
  hasCar: null,
  residency: null,
  worksWithCompany: null,
  employerName: '',
  workDays: [],
  workFrom: '',
  workTo: '',
}

const blankToNull = (s: string) => (s.trim() ? s.trim() : null)

/** The draft → the request for the registered type; the other type's answers are not sent. */
export function capacityRequest(type: ProviderType, d: CapacityDraft): JoinCapacityRequest {
  const both = { workDays: [...d.workDays].sort(), workFrom: d.workFrom || null, workTo: d.workTo || null }
  if (type === 'Company') {
    return {
      ...both,
      techniciansCount: wholeNumber(d.techniciansCount),
      hasWorkshop: d.hasWorkshop,
      workshopAddress: d.hasWorkshop ? blankToNull(d.workshopAddress) : null,
      hasTransportVehicle: d.hasTransportVehicle,
      technicians: d.technicians
        .filter((r) => r.name.trim() || r.phone.trim() || r.specialty.trim())
        .map((r) => ({ name: r.name.trim(), phone: blankToNull(r.phone), specialty: blankToNull(r.specialty) })),
    }
  }
  return {
    ...both,
    technicians: [],
    yearsOfExperience: wholeNumber(d.yearsOfExperience),
    hasTools: d.hasTools,
    hasCar: d.hasCar,
    residency: d.residency,
    worksWithCompany: d.residency === 'Resident' ? d.worksWithCompany : null,
    employerName: d.residency === 'Resident' && d.worksWithCompany ? blankToNull(d.employerName) : null,
  }
}

/** Step 4 (note 95): a company's capacity or an independent technician's, then the days and hours for both. */
export function StepCapacity({
  type,
  draft,
  onChange,
  errors,
}: {
  type: ProviderType
  draft: CapacityDraft
  onChange: (draft: CapacityDraft) => void
  errors: FieldErrors
}) {
  const { t } = useTranslation('join')
  const { lang } = useLang()
  const set = (patch: Partial<CapacityDraft>) => onChange({ ...draft, ...patch })
  const setRow = (i: number, patch: Partial<TechnicianDraft>) =>
    set({ technicians: draft.technicians.map((r, j) => (j === i ? { ...r, ...patch } : r)) })
  const toggleDay = (day: number) =>
    set({ workDays: draft.workDays.includes(day) ? draft.workDays.filter((d) => d !== day) : [...draft.workDays, day] })

  return (
    <div className="space-y-6">
      {type === 'Company' ? (
        <>
          <Field label={t('capacity.techniciansCount')} htmlFor="join-count" required error={errors.techniciansCount}>
            <Input
              id="join-count"
              className={cn(bigInput, 'max-w-[10rem] font-latin tabular')}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={3}
              value={draft.techniciansCount}
              onChange={(e) => set({ techniciansCount: e.target.value })}
              aria-invalid={Boolean(errors.techniciansCount)}
            />
          </Field>
          <YesNo id="join-workshop" label={t('capacity.hasWorkshop')} value={draft.hasWorkshop} onChange={(v) => set({ hasWorkshop: v })} error={errors.hasWorkshop} />
          {draft.hasWorkshop && (
            <Field label={t('capacity.workshopAddress')} htmlFor="join-workshop-address" required error={errors.workshopAddress}>
              <Input
                id="join-workshop-address"
                className={bigInput}
                maxLength={300}
                value={draft.workshopAddress}
                onChange={(e) => set({ workshopAddress: e.target.value })}
                aria-invalid={Boolean(errors.workshopAddress)}
              />
            </Field>
          )}
          <YesNo
            id="join-vehicle"
            label={t('capacity.hasTransportVehicle')}
            value={draft.hasTransportVehicle}
            onChange={(v) => set({ hasTransportVehicle: v })}
            error={errors.hasTransportVehicle}
          />

          <section className="space-y-3" aria-labelledby="join-techs">
            <div>
              <h2 id="join-techs" className="text-sm font-medium">
                {t('capacity.technicians')}
              </h2>
              <p className="text-xs text-muted-foreground">{t('capacity.techniciansHint')}</p>
            </div>
            <FieldError message={errors.technicians} />
            {draft.technicians.map((row, i) => (
              <fieldset key={i} className="space-y-2 rounded-xl border bg-surface p-3">
                <div className="flex items-center justify-between">
                  <legend className="text-sm font-semibold">{t('capacity.row', { n: i + 1 })}</legend>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11 text-destructive"
                    aria-label={t('capacity.removeRow', { n: i + 1 })}
                    onClick={() => set({ technicians: draft.technicians.filter((_, j) => j !== i) })}
                  >
                    <Trash2 />
                  </Button>
                </div>
                <Field label={t('capacity.technicianName')} htmlFor={`join-tech-${i}-name`} required error={errors[`technicians[${i}].name`]}>
                  <Input
                    id={`join-tech-${i}-name`}
                    className={bigInput}
                    maxLength={150}
                    value={row.name}
                    onChange={(e) => setRow(i, { name: e.target.value })}
                    aria-invalid={Boolean(errors[`technicians[${i}].name`])}
                  />
                </Field>
                <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                  <Field label={t('capacity.technicianPhone')} htmlFor={`join-tech-${i}-phone`} optional error={errors[`technicians[${i}].phone`]}>
                    <Input
                      id={`join-tech-${i}-phone`}
                      dir="ltr"
                      type="tel"
                      inputMode="numeric"
                      className={cn(bigInput, 'font-latin tabular')}
                      placeholder="05XXXXXXXX"
                      maxLength={16}
                      value={row.phone}
                      onChange={(e) => setRow(i, { phone: e.target.value })}
                      aria-invalid={Boolean(errors[`technicians[${i}].phone`])}
                    />
                  </Field>
                  <Field label={t('capacity.technicianSpecialty')} htmlFor={`join-tech-${i}-spec`} optional error={errors[`technicians[${i}].specialty`]}>
                    <Input
                      id={`join-tech-${i}-spec`}
                      className={bigInput}
                      maxLength={150}
                      value={row.specialty}
                      onChange={(e) => setRow(i, { specialty: e.target.value })}
                    />
                  </Field>
                </div>
              </fieldset>
            ))}
            {draft.technicians.length < 100 && (
              <Button
                variant="outline"
                className="h-12 w-full text-base"
                onClick={() => set({ technicians: [...draft.technicians, { name: '', phone: '', specialty: '' }] })}
              >
                <Plus /> {t('capacity.addRow')}
              </Button>
            )}
          </section>
        </>
      ) : (
        <>
          <Field label={t('capacity.yearsOfExperience')} htmlFor="join-years" required error={errors.yearsOfExperience}>
            <Input
              id="join-years"
              className={cn(bigInput, 'max-w-[10rem] font-latin tabular')}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={2}
              value={draft.yearsOfExperience}
              onChange={(e) => set({ yearsOfExperience: e.target.value })}
              aria-invalid={Boolean(errors.yearsOfExperience)}
            />
          </Field>
          <YesNo id="join-tools" label={t('capacity.hasTools')} value={draft.hasTools} onChange={(v) => set({ hasTools: v })} error={errors.hasTools} />
          <YesNo id="join-car" label={t('capacity.hasCar')} value={draft.hasCar} onChange={(v) => set({ hasCar: v })} error={errors.hasCar} />
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-medium">{t('capacity.residency')}</legend>
            <div className="grid grid-cols-2 gap-2" role="radiogroup">
              {(['Saudi', 'Resident'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={draft.residency === r}
                  onClick={() => set({ residency: r })}
                  className={cn(
                    'h-12 rounded-md border text-base font-medium transition-colors',
                    draft.residency === r ? 'border-primary bg-primary-soft text-primary' : 'border-input bg-surface hover:bg-muted',
                    errors.residency && !draft.residency && 'border-destructive',
                  )}
                >
                  {enumLabel('ProviderJoinResidency', r, lang)}
                </button>
              ))}
            </div>
            <FieldError message={errors.residency} />
          </fieldset>
          {draft.residency === 'Resident' && (
            <YesNo
              id="join-employer"
              label={t('capacity.worksWithCompany')}
              value={draft.worksWithCompany}
              onChange={(v) => set({ worksWithCompany: v })}
              error={errors.worksWithCompany}
            />
          )}
          {draft.residency === 'Resident' && draft.worksWithCompany && (
            <Field label={t('capacity.employerName')} htmlFor="join-employer-name" required error={errors.employerName}>
              <Input
                id="join-employer-name"
                className={bigInput}
                maxLength={150}
                value={draft.employerName}
                onChange={(e) => set({ employerName: e.target.value })}
                aria-invalid={Boolean(errors.employerName)}
              />
            </Field>
          )}
        </>
      )}

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">
          {t('capacity.workDays')} <span className="text-destructive" aria-hidden>*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {WEEK_DAYS.map((day) => (
            <Pill key={day} selected={draft.workDays.includes(day)} onClick={() => toggleDay(day)}>
              {t(`capacity.days.${day}`)}
            </Pill>
          ))}
        </div>
        <FieldError message={errors.workDays} />
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">
          {t('capacity.workHours')} <span className="text-destructive" aria-hidden>*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2">
          <Field label={t('capacity.from')} htmlFor="join-from">
            <Input
              id="join-from"
              type="time"
              step={1800}
              className={cn(bigInput, 'font-latin tabular')}
              value={draft.workFrom}
              onChange={(e) => set({ workFrom: e.target.value })}
              aria-invalid={Boolean(errors.workHours)}
            />
          </Field>
          <Field label={t('capacity.to')} htmlFor="join-to">
            <Input
              id="join-to"
              type="time"
              step={1800}
              className={cn(bigInput, 'font-latin tabular')}
              value={draft.workTo}
              onChange={(e) => set({ workTo: e.target.value })}
              aria-invalid={Boolean(errors.workHours)}
            />
          </Field>
        </div>
        <FieldError message={errors.workHours} />
      </fieldset>
    </div>
  )
}
