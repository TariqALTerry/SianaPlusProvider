import { ArrowLeft, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Hammer, LayoutGrid, SprayCan, WashingMachine, Wrench, type LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fileUrl } from '@/api/files'
import type { JoinCategoryOption } from '@/api/types'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { useJoinLanguage } from '../language'
import { listSeparator, localName, sectionName, specialtiesOf } from '../logic'

/** A picture for the sections the catalog ships with, by the catalog's own name; any other section gets the wrench. */
const SECTION_ICONS: Record<string, LucideIcon> = {
  'أجهزة خربت': WashingMachine,
  'شغل بيت': Hammer,
  'تنظيف': SprayCan,
  'خدمات أخرى': LayoutGrid,
}

function SectionIcon({ category, className }: { category: JoinCategoryOption; className?: string }) {
  const picture = fileUrl(category.iconUrl)
  const Icon = SECTION_ICONS[category.nameAr.trim()] ?? Wrench
  return (
    <span className={cn('flex shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary', className)}>
      {picture ? <img src={picture} alt="" className="size-6 object-contain" /> : <Icon className="size-5" aria-hidden />}
    </span>
  )
}

/**
 * The landing page's sections (note 94): one button per catalog section, in providers' wording. A button opens that
 * section's services, grouped by specialty, with the way into the application under them. Everything comes from
 * `GET catalog`.
 */
export function SectionStrip({
  categories,
  cta,
  onStart,
  className,
}: {
  categories: JoinCategoryOption[]
  /** The label of the button that opens the application. */
  cta: string
  onStart: () => void
  /** The page's own width and side padding. */
  className?: string
}) {
  const { t, i18n } = useTranslation('join')
  const { lang } = useJoinLanguage()
  const rtl = i18n.dir() === 'rtl'
  const Chevron = rtl ? ChevronLeft : ChevronRight
  const [openId, setOpenId] = useState<string | null>(null)
  const open = categories.find((c) => c.id === openId) ?? null

  return (
    <div className="border-b bg-surface">
      <div className={cn(className, 'py-6')}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-sm font-semibold text-muted-foreground">{t('landing.strip')}</p>
          <p className="text-xs text-muted-foreground">{t('landing.stripHint')}</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenId(c.id)}
              className={cn(
                'group relative flex flex-col items-start gap-2.5 rounded-2xl border bg-background p-3 text-start shadow-sm transition sm:min-h-[4.25rem] sm:flex-row sm:items-center sm:gap-3',
                'hover:-translate-y-0.5 hover:border-primary hover:shadow-md active:translate-y-0 active:shadow-sm',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0',
              )}
            >
              <SectionIcon category={c} className="size-10 sm:size-11" />
              <span className="min-w-0 sm:flex-1">
                <span className="block font-bold leading-snug">{sectionName(c, lang)}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{t('services.count', { count: c.services.length })}</span>
              </span>
              <Chevron
                className="absolute end-3 top-4 size-4 shrink-0 text-muted-foreground transition-transform group-hover:text-primary sm:static motion-reduce:transition-none ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                aria-hidden
              />
            </button>
          ))}
        </div>
      </div>
      {open && (
        <SectionSheet
          key={open.id}
          category={open}
          cta={cta}
          onClose={() => setOpenId(null)}
          onStart={() => {
            setOpenId(null)
            onStart()
          }}
        />
      )}
    </div>
  )
}

/** One section's services: a bottom sheet on a phone, a centred window on a wider screen. */
function SectionSheet({ category, cta, onClose, onStart }: { category: JoinCategoryOption; cta: string; onClose: () => void; onStart: () => void }) {
  const { t, i18n } = useTranslation('join')
  const { lang } = useJoinLanguage()
  const Forward = i18n.dir() === 'rtl' ? ArrowLeft : ArrowRight
  const specialties = useMemo(() => specialtiesOf([category]), [category])
  const [shown, setShown] = useState<ReadonlySet<string>>(() => new Set(specialties.slice(0, 1).map((s) => s.key)))

  const toggle = (key: string) =>
    setShown((current) => {
      const next = new Set(current)
      if (!next.delete(key)) next.add(key)
      return next
    })

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        size="lg"
        className="bottom-0 top-auto max-h-[88dvh] w-full translate-y-0 overflow-hidden rounded-b-none rounded-t-3xl border-x-0 border-b-0 sm:bottom-auto sm:top-1/2 sm:w-[calc(100vw-2rem)] sm:-translate-y-1/2 sm:rounded-2xl sm:border"
      >
        <div className="flex shrink-0 items-center gap-3 border-b px-4 py-4 pe-12 sm:px-5">
          <SectionIcon category={category} className="size-12" />
          <div className="min-w-0">
            <DialogTitle className="text-lg font-bold leading-snug">{sectionName(category, lang)}</DialogTitle>
            <DialogDescription className="mt-0.5 text-sm text-muted-foreground">
              {t('landing.sectionSummary', { specialties: specialties.length, count: category.services.length })}
            </DialogDescription>
          </div>
        </div>
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto bg-background px-4 py-4 sm:px-5">
          {specialties.map((s) => {
            const on = shown.has(s.key)
            return (
              <li key={s.key} className={cn('rounded-2xl border bg-surface transition-colors', on && 'border-primary/40')}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => toggle(s.key)}
                  className="flex min-h-14 w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold leading-snug">{localName(lang, s.name, s.nameEn)}</span>
                    {!on && <span className="mt-0.5 block truncate text-sm text-muted-foreground">{s.services.map((x) => localName(lang, x.nameAr, x.nameEn)).join(listSeparator(lang))}</span>}
                  </span>
                  <span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary tabular">{s.services.length}</span>
                  <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none', on && 'rotate-180')} aria-hidden />
                </button>
                {on && (
                  <ul className="flex flex-wrap gap-1.5 px-3.5 pb-3.5">
                    {s.services.map((x) => (
                      <li key={x.id} className="rounded-full border bg-background px-3 py-1.5 text-sm leading-snug">
                        {localName(lang, x.nameAr, x.nameEn)}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
        <div className="shrink-0 border-t px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-brand-yellow px-6 text-base font-bold text-brand-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {cta} <Forward className="size-5" aria-hidden />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
