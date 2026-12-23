import { Check } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fileUrl } from '@/api/files'
import type { JoinCategoryOption } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { useJoinLanguage } from '../language'
import { chosenIn, localName, sectionName, specialtiesOf, toggleSpecialty, type Specialty } from '../logic'
import { FieldError } from './Kit'

/**
 * Step 2 (note 93): the platform's catalog, picked by specialty. One tap on a specialty takes all of its services;
 * "أختار من خدماتها" opens their list for whoever does only some of them. Only service IDs are sent.
 */
export function StepServices({
  categories,
  selected,
  onChange,
  error,
}: {
  categories: JoinCategoryOption[]
  selected: string[]
  onChange: (ids: string[]) => void
  error?: string
}) {
  const { t } = useTranslation('join')
  const { lang } = useJoinLanguage()
  const chosen = useMemo(() => new Set(selected), [selected])
  const specialties = useMemo(() => specialtiesOf(categories), [categories])
  const firstWithChoice = categories.find((c) => c.services.some((s) => chosen.has(s.id)))
  const [openId, setOpenId] = useState<string | null>(firstWithChoice?.id ?? categories[0]?.id ?? null)
  const [editKey, setEditKey] = useState<string | null>(null)
  const editing = specialties.find((s) => s.key === editKey) ?? null
  const picked = specialties.filter((s) => chosenIn(s, chosen) > 0)

  return (
    <div className="space-y-3">
      <div className="sticky top-0 z-10 -mx-4 flex gap-2 overflow-x-auto bg-surface px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label={t('services.sections')}>
        {categories.map((c) => {
          const count = picked.filter((s) => s.categoryId === c.id).length
          const active = c.id === openId
          const icon = fileUrl(c.iconUrl)
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setOpenId(c.id)}
              className={cn(
                'flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
                active ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-surface hover:bg-muted',
              )}
            >
              {icon && <img src={icon} alt="" className="size-5 rounded-sm bg-white object-contain" />}
              {sectionName(c, lang)}
              {count > 0 && (
                <span className="flex h-[1.375rem] min-w-[1.375rem] items-center justify-center rounded-full bg-brand-yellow px-1 text-xs font-bold text-brand-ink tabular">
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="tabpanel">
        {specialties
          .filter((s) => s.categoryId === openId)
          .map((s) => {
            const count = chosenIn(s, chosen)
            const on = count > 0
            return (
              <div key={s.key} className={cn('flex flex-col rounded-2xl border-[1.5px] transition-colors', on ? 'border-primary bg-primary-soft' : 'border-input bg-surface')}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange(toggleSpecialty(selected, s))}
                  className="flex min-h-[4.75rem] flex-1 items-start gap-2 rounded-2xl p-3 text-start"
                >
                  <span className="min-w-0 flex-1 space-y-1">
                    <span className="block font-bold leading-snug">{localName(lang, s.name, s.nameEn)}</span>
                    <span className={cn('block text-xs tabular', on ? 'font-medium text-primary' : 'text-muted-foreground')}>
                      {on && count < s.services.length
                        ? t('services.partial', { chosen: count, total: s.services.length })
                        : t('services.count', { count: s.services.length })}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px]',
                      on ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-surface text-transparent',
                    )}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                </button>
                {on && (
                  <button
                    type="button"
                    onClick={() => setEditKey(s.key)}
                    className="min-h-10 rounded-b-2xl border-t border-primary/25 px-2 text-[0.8125rem] font-semibold text-primary hover:underline"
                  >
                    {t('services.pickFrom')}
                  </button>
                )}
              </div>
            )
          })}
      </div>

      <div className="sticky bottom-0 space-y-1 bg-surface pt-1">
        <div className="rounded-lg bg-muted px-3 py-2 text-sm font-medium tabular" aria-live="polite">
          {picked.length === 0 ? t('services.none') : t('services.summary', { specialties: picked.length, count: selected.length })}
        </div>
        <FieldError message={error} />
      </div>

      <ServiceSheet specialty={editing} chosen={chosen} selected={selected} onChange={onChange} onClose={() => setEditKey(null)} />
    </div>
  )
}

/** The services of one specialty: a bottom sheet on a phone, a centred dialog on a wide screen. */
function ServiceSheet({
  specialty,
  chosen,
  selected,
  onChange,
  onClose,
}: {
  specialty: Specialty | null
  chosen: ReadonlySet<string>
  selected: string[]
  onChange: (ids: string[]) => void
  onClose: () => void
}) {
  const { t } = useTranslation('join')
  const { lang } = useJoinLanguage()
  const services = specialty?.services ?? []
  const count = specialty ? chosenIn(specialty, chosen) : 0
  const all = services.length > 0 && count === services.length
  const ids = new Set(services.map((s) => s.id))
  const setAll = (on: boolean) => onChange([...selected.filter((id) => !ids.has(id)), ...(on ? services.map((s) => s.id) : [])])
  const toggle = (id: string) => onChange(chosen.has(id) ? selected.filter((x) => x !== id) : [...selected, id])

  return (
    <Dialog open={specialty !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        hideClose
        size="sm"
        className="bottom-0 top-auto max-h-[85dvh] w-full translate-y-0 gap-3 rounded-b-none rounded-t-3xl border-x-0 border-b-0 p-4 sm:bottom-auto sm:top-1/2 sm:w-[calc(100vw-2rem)] sm:-translate-y-1/2 sm:rounded-2xl sm:border"
        style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <DialogTitle className="text-lg font-bold leading-snug">{specialty ? localName(lang, specialty.name, specialty.nameEn) : ''}</DialogTitle>
            <DialogDescription className="tabular" aria-live="polite">
              {t('services.sheetChosen', { chosen: count, total: services.length })}
            </DialogDescription>
          </div>
          <Button variant="outline" className="h-11 shrink-0 px-3.5 text-sm text-primary" onClick={() => setAll(!all)}>
            {all ? t('services.clearAll') : t('services.selectAll')}
          </Button>
        </div>
        <ul className="-mx-1 min-h-0 flex-1 space-y-1.5 overflow-y-auto px-1 py-0.5">
          {services.map((s) => {
            const on = chosen.has(s.id)
            return (
              <li key={s.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggle(s.id)}
                  className={cn(
                    'flex min-h-12 w-full items-center gap-3 rounded-xl border px-3 py-1.5 text-start text-[0.95rem] leading-snug transition-colors',
                    on ? 'border-primary/40 bg-primary-soft' : 'border-input bg-surface hover:bg-muted',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-lg border-[1.5px]',
                      on ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-surface text-transparent',
                    )}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="min-w-0 flex-1">{localName(lang, s.nameAr, s.nameEn)}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <Button className="h-12 shrink-0 text-base" onClick={onClose}>
          {t('services.done')}
        </Button>
      </DialogContent>
    </Dialog>
  )
}
