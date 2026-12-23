import { Check, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { JoinDistrictOption } from '@/api/types'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useJoinLanguage } from '../language'
import { localName } from '../logic'
import { bigInput, FieldError } from './Kit'

/** Arabic letters that people type either way: أإآ→ا، ة→ه، ى→ي, without tashkeel. */
export function foldArabic(text: string): string {
  return text
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .trim()
}

/** Step 3 (note 94): Riyadh's districts as the coverage map names them; search, then tick several. */
export function StepDistricts({
  districts,
  selected,
  onChange,
  waitlisted,
  error,
}: {
  districts: JoinDistrictOption[]
  selected: string[]
  onChange: (names: string[]) => void
  waitlisted: boolean
  error?: string
}) {
  const { t } = useTranslation('join')
  const { lang } = useJoinLanguage()
  const [query, setQuery] = useState('')
  const chosen = useMemo(() => new Set(selected), [selected])
  const folded = foldArabic(query)
  const shown = useMemo(
    () =>
      folded
        ? districts.filter((d) => foldArabic(d.name).includes(folded) || (d.nameEn ?? '').toLowerCase().includes(folded))
        : districts,
    [districts, folded],
  )
  const allOn = districts.length > 0 && districts.every((d) => chosen.has(d.name))
  const toggle = (name: string) => onChange(chosen.has(name) ? selected.filter((x) => x !== name) : [...selected, name])

  return (
    <div className="space-y-4">
      {waitlisted && <p className="rounded-lg border border-tone-waiting/30 bg-tone-waiting-soft px-3 py-2.5 text-sm text-tone-waiting">{t('districts.waitlist')}</p>}

      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          type="search"
          className={cn(bigInput, 'ps-10')}
          placeholder={t('districts.search')}
          aria-label={t('districts.search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium tabular" aria-live="polite">
          {selected.length === 0 ? t('districts.none') : t('districts.selected', { count: selected.length })}
        </p>
        <button
          type="button"
          onClick={() => onChange(allOn ? [] : districts.map((d) => d.name))}
          className="min-h-11 shrink-0 px-2 text-sm font-medium text-primary hover:underline"
        >
          {allOn ? t('districts.clearAll') : t('districts.all')}
        </button>
      </div>

      {selected.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {selected.map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => toggle(name)}
                aria-label={t('districts.remove', { name })}
                className="inline-flex min-h-9 items-center gap-1 rounded-full bg-primary-soft px-3 text-sm font-medium text-primary"
              >
                {name} <X className="size-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}

      <FieldError message={error} />

      <ul className="divide-y overflow-hidden rounded-xl border bg-surface">
        {shown.map((d) => {
          const on = chosen.has(d.name)
          return (
            <li key={d.name}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(d.name)}
                className={cn('flex min-h-12 w-full items-center gap-3 px-4 py-2 text-start', on && 'bg-primary-soft/60')}
              >
                <span
                  className={cn(
                    'flex size-5 shrink-0 items-center justify-center rounded border',
                    on ? 'border-primary bg-primary text-primary-foreground' : 'border-input',
                  )}
                  aria-hidden
                >
                  {on && <Check className="size-3.5" />}
                </span>
                <span className="min-w-0 flex-1 text-base">{localName(lang, d.name, d.nameEn)}</span>
              </button>
            </li>
          )
        })}
        {shown.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">{t('districts.noMatch')}</li>}
      </ul>
    </div>
  )
}
