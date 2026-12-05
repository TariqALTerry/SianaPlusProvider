import { Hammer, LayoutGrid, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fileUrl } from '@/api/files'
import type { JoinCategoryOption } from '@/api/types'
import { cn } from '@/lib/utils'
import { FieldError, Pill } from './Kit'

/** Shown only when a category has no picture in the catalog. */
const FALLBACK_ICONS: LucideIcon[] = [Wrench, Hammer, Sparkles, LayoutGrid]

function groupBySubcategory(category: JoinCategoryOption) {
  const groups = new Map<string, JoinCategoryOption['services']>()
  for (const s of category.services) {
    const list = groups.get(s.subcategoryNameAr) ?? []
    list.push(s)
    groups.set(s.subcategoryNameAr, list)
  }
  return [...groups.entries()]
}

/** Step 2 (note 93): the platform's catalog with its icons; only service IDs are sent. */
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
  const chosen = useMemo(() => new Set(selected), [selected])
  const firstWithChoice = categories.find((c) => c.services.some((s) => chosen.has(s.id)))
  const [openId, setOpenId] = useState<string | null>(firstWithChoice?.id ?? categories[0]?.id ?? null)
  const open = categories.find((c) => c.id === openId) ?? null
  const groups = useMemo(() => (open ? groupBySubcategory(open) : []), [open])

  const toggle = (id: string) => onChange(chosen.has(id) ? selected.filter((x) => x !== id) : [...selected, id])
  const setMany = (ids: string[], on: boolean) => {
    const next = new Set(selected)
    for (const id of ids) {
      if (on) next.add(id)
      else next.delete(id)
    }
    onChange([...next])
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2" role="tablist">
        {categories.map((c, i) => {
          const Icon = FALLBACK_ICONS[i % FALLBACK_ICONS.length]
          const count = c.services.filter((s) => chosen.has(s.id)).length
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
                'flex min-h-[4.75rem] items-center gap-3 rounded-xl border p-3 text-start transition-colors',
                active ? 'border-primary bg-primary-soft' : 'border-input bg-surface hover:bg-muted',
              )}
            >
              <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface">
                {icon ? <img src={icon} alt="" className="size-8 object-contain" /> : <Icon className="size-5 text-primary" aria-hidden />}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{c.nameAr}</span>
                {count > 0 && <span className="text-xs font-medium text-primary tabular">{t('services.inCategory', { count })}</span>}
              </span>
            </button>
          )
        })}
      </div>

      {open && (
        <div className="space-y-5" role="tabpanel">
          {groups.map(([sub, services]) => {
            const ids = services.map((s) => s.id)
            const all = ids.every((id) => chosen.has(id))
            return (
              <section key={sub} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-muted-foreground">{sub}</h3>
                  <button
                    type="button"
                    onClick={() => setMany(ids, !all)}
                    className="min-h-11 shrink-0 px-2 text-sm font-medium text-primary hover:underline"
                  >
                    {all ? t('services.clearAll') : t('services.all')}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => (
                    <Pill key={s.id} selected={chosen.has(s.id)} onClick={() => toggle(s.id)}>
                      {s.nameAr}
                    </Pill>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}

      <div className="rounded-lg bg-muted px-3 py-2 text-sm font-medium tabular" aria-live="polite">
        {selected.length === 0 ? t('services.none') : t('services.selected', { count: selected.length })}
      </div>
      <FieldError message={error} />
    </div>
  )
}
