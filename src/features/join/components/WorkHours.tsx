import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { WEEK_DAYS, type CapacityDraft, type FieldErrors } from '../logic'
import { bigInput, FieldError, Pill } from './Kit'

/** The end of step 4 (note 95), for a company and a technician alike: the work days and the hours. */
export function WorkHours({ draft, onChange, errors }: { draft: CapacityDraft; onChange: (draft: CapacityDraft) => void; errors: FieldErrors }) {
  const { t } = useTranslation('join')
  const set = (patch: Partial<CapacityDraft>) => onChange({ ...draft, ...patch })
  const toggleDay = (day: number) =>
    set({ workDays: draft.workDays.includes(day) ? draft.workDays.filter((d) => d !== day) : [...draft.workDays, day] })

  return (
    <div className="space-y-5">
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">{t('capacity.workDays')}</legend>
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
        <legend className="mb-2 text-sm font-medium">{t('capacity.workHours')}</legend>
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
