import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/features/auth/AuthLayout'
import { cn } from '@/lib/utils'

/**
 * The join page's own building blocks. Phone first: touch targets ≥ 44px, inputs at 16px (so iPhone does not zoom),
 * nothing wider than the screen at 360px.
 */

/** 16px text and 48px height on every input of the page. */
export const bigInput = 'h-12 text-base'

export function JoinHeader({ children }: { children?: ReactNode }) {
  const { t } = useTranslation('join')
  return (
    <header className="hero-gradient relative overflow-hidden text-white">
      <div className="brand-pattern absolute inset-0 opacity-80" aria-hidden />
      <div className="relative mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
        <LogoMark className="size-9" />
        <div className="min-w-0 leading-tight">
          <div className="font-semibold">{t('brand')}</div>
          <div className="text-xs text-brand-mint">{t('partners')}</div>
        </div>
      </div>
      {children}
    </header>
  )
}

/** A whole-screen page: header, a centred column, nothing overflowing sideways. */
export function JoinScreen({ header, children, footer }: { header?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-hidden bg-background">
      {header ?? <JoinHeader />}
      <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-6 pt-5">{children}</main>
      {footer}
    </div>
  )
}

export function Progress({ index, total, title, hint }: { index: number; total: number; title: string; hint?: string }) {
  const { t } = useTranslation('join')
  const pct = Math.round((index / total) * 100)
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-primary tabular" aria-live="polite">
          {t('progress', { index, total })}
        </p>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={index}
        aria-label={t('progress', { index, total })}
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      <div>
        <h1 className="text-xl font-bold leading-snug">{title}</h1>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
    </div>
  )
}

/** The bottom bar of a step: "التالي" saves then moves; "رجوع" never saves and never loses what was typed. */
export function StepFooter({
  onBack,
  onNext,
  nextLabel,
  busy,
  error,
  extra,
}: {
  onBack?: () => void
  onNext: () => void
  nextLabel?: string
  busy?: boolean
  error?: string | null
  extra?: ReactNode
}) {
  const { t } = useTranslation('join')
  const { i18n } = useTranslation()
  const rtl = i18n.dir() === 'rtl'
  return (
    <div className="sticky bottom-0 z-10 border-t bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
      <div className="mx-auto w-full max-w-xl space-y-2 px-4 py-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        {error && (
          <p role="alert" className="rounded-md bg-destructive-soft px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex gap-2">
          {onBack && (
            <Button variant="outline" className="h-12 shrink-0 px-4 text-base" onClick={onBack} disabled={busy}>
              {rtl ? <ArrowRight /> : <ArrowLeft />} {t('back')}
            </Button>
          )}
          <Button className="h-12 flex-1 text-base" onClick={onNext} loading={busy}>
            {busy ? t('saving') : (nextLabel ?? t('next'))}
            {!busy && !nextLabel && (rtl ? <ArrowLeft /> : <ArrowRight />)}
          </Button>
        </div>
        {extra}
      </div>
    </div>
  )
}

/** Two big buttons for a yes/no question; `null` = not answered yet. */
export function YesNo({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string
  label: string
  value: boolean | null
  onChange: (value: boolean) => void
  error?: string
}) {
  const { t } = useTranslation('join')
  return (
    <fieldset className="space-y-2" aria-invalid={error ? true : undefined}>
      <legend id={id} className="mb-2 text-sm font-medium">
        {label}
      </legend>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby={id}>
        {[true, false].map((option) => (
          <button
            key={String(option)}
            type="button"
            role="radio"
            aria-checked={value === option}
            onClick={() => onChange(option)}
            className={cn(
              'h-12 rounded-md border text-base font-medium transition-colors',
              value === option ? 'border-primary bg-primary-soft text-primary' : 'border-input bg-surface hover:bg-muted',
              error && value === null && 'border-destructive',
            )}
          >
            {option ? t('capacity.yes') : t('capacity.no')}
          </button>
        ))}
      </div>
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}

/** A selectable pill (services, districts, days): 44px tall, wraps freely. */
export function Pill({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'min-h-11 max-w-full rounded-full border px-4 py-2 text-start text-sm font-medium leading-snug transition-colors',
        selected ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-surface hover:bg-muted',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="text-xs text-destructive" role="alert">
      {message}
    </p>
  )
}
