import { ArrowLeft, ArrowRight, Globe } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/features/auth/AuthLayout'
import { cn } from '@/lib/utils'
import { useJoinLanguage } from '../language'

/**
 * The join page's own building blocks. Phone first: touch targets ≥ 44px, inputs at 16px (so iPhone does not zoom),
 * nothing wider than the screen at 360px.
 */

/** 16px text and 48px height on every input of the page. */
export const bigInput = 'h-12 text-base'

/**
 * Switches the page between its two languages. It names the other language in that language, so whoever cannot read
 * the page can still find it.
 */
export function LanguageToggle({ onDark, className }: { onDark?: boolean; className?: string }) {
  const { other, toggle } = useJoinLanguage()
  return (
    <button
      type="button"
      lang={other}
      onClick={toggle}
      aria-label={other === 'en' ? 'Switch to English' : 'التحويل إلى العربية'}
      className={cn(
        'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold transition-colors',
        onDark ? 'border-white/25 text-white hover:bg-white/10' : 'border-input bg-surface hover:bg-muted',
        className,
      )}
    >
      <Globe className="size-4" aria-hidden />
      {other === 'en' ? <span aria-hidden>EN</span> : <span aria-hidden>عربي</span>}
    </button>
  )
}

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
        <LanguageToggle onDark className="ms-auto" />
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
