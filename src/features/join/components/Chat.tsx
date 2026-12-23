import { ArrowLeft, ArrowRight, Undo2, type LucideIcon } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LogoMark } from '@/features/auth/AuthLayout'
import { cn } from '@/lib/utils'
import type { Question } from '../chat'
import { bigInput } from './Kit'

export interface ChatMessage {
  id: number
  from: 'bot' | 'me'
  text: string
  /** The server (or a first look) refused the last answer. */
  tone?: 'error'
}

export interface ChatChoice {
  key: string
  label: string
  hint?: string
  icon?: LucideIcon
}

/** What the box at the bottom asks for, by the kind of the current question. */
export type Composer =
  | { kind: 'text'; label: string; value: string; onSubmit: (value: string) => void; numeric?: boolean; phone?: boolean; maxLength: number; placeholder?: string }
  | { kind: 'choice'; label: string; choices: ChatChoice[]; onPick: (key: string) => void; /** A long list (the cities): three smaller buttons a row. */ dense?: boolean }
  | { kind: 'panel'; body: ReactNode; nextLabel: string; onNext: () => void; altLabel?: string; onAlt?: () => void; note?: string; /** A long pick list (the specialties): more of the screen. */ tall?: boolean }

export interface FileRow {
  label: string
  /** Null until the question is answered. */
  value: string | null
  ltr?: boolean
}

/**
 * The join form as a conversation: the assistant asks, the box at the bottom takes one answer at a time. On a wide
 * screen the answers also fill «ملف الانضمام» beside the chat. Phone first: 16px inputs, 44px targets, no sideways scroll.
 */
export function Chat({
  messages,
  question,
  position,
  composer,
  busy,
  error,
  onBack,
  onHome,
  file,
  number,
}: {
  messages: ChatMessage[]
  question: Question
  position: { index: number; total: number }
  composer: Composer
  busy: boolean
  error: string | null
  /** «تعديل الإجابة السابقة»; absent on the first question and once the form is finished. */
  onBack?: () => void
  onHome: () => void
  file: FileRow[]
  /** `P-0007`, once step 1 is saved. */
  number: string | null
}) {
  const { t, i18n } = useTranslation('join')
  const rtl = i18n.dir() === 'rtl'
  const done = file.filter((r) => r.value !== null).length
  const pct = Math.round((done / Math.max(1, file.length)) * 100)

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-background lg:flex-row">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="hero-gradient relative shrink-0 overflow-hidden text-white">
          <div className="brand-pattern absolute inset-0 opacity-80" aria-hidden />
          <div className="relative mx-auto w-full max-w-2xl space-y-3 px-4 pb-3 pt-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onHome}
                aria-label={t('chat.home')}
                className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/30 transition-colors hover:bg-white/10"
              >
                {rtl ? <ArrowRight className="size-5" aria-hidden /> : <ArrowLeft className="size-5" aria-hidden />}
              </button>
              <div className="min-w-0 flex-1 leading-tight">
                <h1 className="text-base font-bold">{t('title')}</h1>
                <p className="truncate text-xs text-brand-mint">{t('chat.sub')}</p>
              </div>
              {number && (
                <span dir="ltr" className="shrink-0 rounded-full border border-brand-yellow/70 px-3 py-1 font-latin text-sm font-bold text-brand-yellow tabular">
                  {number}
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              <div
                className="h-1.5 overflow-hidden rounded-full bg-white/20"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={position.total}
                aria-valuenow={position.index}
                aria-label={t('chat.progress', position)}
              >
                <div
                  className="h-full rounded-full bg-brand-yellow transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${Math.round((position.index / position.total) * 100)}%` }}
                />
              </div>
              <p className="text-xs text-white/80 tabular">{t('chat.progress', position)}</p>
            </div>
          </div>
        </header>

        {/* Reversed column: the thread stays pinned to its newest message without any scrolling code. */}
        <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto px-4 py-4">
          <ol className="mx-auto flex w-full max-w-2xl flex-col gap-2.5" aria-live="polite">
            {messages.map((m) => (
              <li key={m.id} className={cn('flex max-w-[88%] items-end gap-2', m.from === 'me' ? 'self-end' : 'self-start')}>
                {m.from === 'bot' && <LogoMark className="size-7 shrink-0" />}
                <p
                  className={cn(
                    'whitespace-pre-line rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed',
                    m.from === 'me' && 'rounded-ee-md bg-primary text-primary-foreground',
                    m.from === 'bot' && m.tone !== 'error' && 'rounded-es-md border bg-surface',
                    m.tone === 'error' && 'rounded-es-md border border-destructive/30 bg-destructive-soft text-destructive',
                  )}
                >
                  {m.text}
                </p>
              </li>
            ))}
            {busy && (
              <li className="flex items-end gap-2 self-start" role="status">
                <LogoMark className="size-7 shrink-0" />
                <p className="rounded-2xl rounded-es-md border bg-surface px-4 py-2.5 text-sm text-muted-foreground">{t('saving')}</p>
              </li>
            )}
          </ol>
        </div>

        <div className="shrink-0 border-t bg-surface">
          <div
            className="mx-auto w-full max-w-2xl space-y-2.5 px-4 pt-3"
            style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
          >
            <ComposerBox key={question} composer={composer} busy={busy} />
            {error && (
              <p role="alert" className="rounded-md bg-destructive-soft px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            )}
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                disabled={busy}
                className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-50"
              >
                <Undo2 className="size-4" aria-hidden /> {t('chat.back')}
              </button>
            )}
          </div>
        </div>
      </div>

      <aside className="hidden w-[23.5rem] shrink-0 flex-col gap-5 overflow-y-auto border-s bg-surface p-6 lg:flex" aria-label={t('chat.file.title')}>
        <div className="flex items-center gap-4">
          <Ring pct={pct} label={t('chat.file.progress', { pct })} />
          <div className="min-w-0">
            <h2 className="text-lg font-bold">{t('chat.file.title')}</h2>
            <p className="text-sm text-muted-foreground">{t('chat.file.hint')}</p>
          </div>
        </div>
        <dl className="divide-y rounded-2xl border px-4">
          {file.map((row) => (
            <div key={row.label} className="flex gap-3 py-2.5">
              <dt className="w-24 shrink-0 text-sm text-muted-foreground">{row.label}</dt>
              <dd
                dir={row.ltr && row.value ? 'ltr' : undefined}
                className={cn('min-w-0 flex-1 text-sm leading-relaxed', row.value ? 'font-semibold' : 'text-muted-foreground', row.ltr && row.value && 'text-end font-latin tabular')}
              >
                {row.value ?? t('chat.file.empty')}
              </dd>
            </div>
          ))}
        </dl>
        <p className="rounded-xl border border-brand-yellow/50 bg-brand-cream px-3 py-2.5 text-sm leading-relaxed text-brand-ink">{t('chat.file.note')}</p>
      </aside>
    </div>
  )
}

function Ring({ pct, label }: { pct: number; label: string }) {
  const length = 2 * Math.PI * 36
  return (
    <div className="relative size-[4.75rem] shrink-0">
      <svg role="img" aria-label={label} viewBox="0 0 84 84" className="size-full -rotate-90">
        <circle cx="42" cy="42" r="36" fill="none" strokeWidth="8" className="stroke-muted" />
        <circle
          cx="42"
          cy="42"
          r="36"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className="stroke-brand-yellow"
          strokeDasharray={`${(length * pct) / 100} ${length}`}
        />
      </svg>
      <span dir="ltr" className="absolute inset-0 flex items-center justify-center font-latin text-base font-bold tabular">
        {pct}%
      </span>
    </div>
  )
}

/** Remounted for every question (`key`), so a typed answer never leaks into the next one. */
function ComposerBox({ composer, busy }: { composer: Composer; busy: boolean }) {
  const { t, i18n } = useTranslation('join')
  const rtl = i18n.dir() === 'rtl'
  const [draft, setDraft] = useState(composer.kind === 'text' ? composer.value : '')

  // Going back to a question shows the answer given before.
  const initial = composer.kind === 'text' ? composer.value : ''
  useEffect(() => setDraft(initial), [initial])

  if (composer.kind === 'text') {
    const submit = (e: FormEvent) => {
      e.preventDefault()
      if (!busy) composer.onSubmit(draft)
    }
    return (
      <form onSubmit={submit} className="space-y-1.5" noValidate>
        <label htmlFor="join-answer" className="text-sm font-medium">
          {composer.label}
        </label>
        <div className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Input
              id="join-answer"
              autoFocus
              className={cn(bigInput, (composer.numeric || composer.phone) && 'font-latin tabular', composer.phone && 'pl-16')}
              dir={composer.numeric || composer.phone ? 'ltr' : undefined}
              type={composer.phone ? 'tel' : 'text'}
              inputMode={composer.numeric || composer.phone ? 'numeric' : undefined}
              autoComplete={composer.phone ? 'tel-national' : 'off'}
              maxLength={composer.maxLength}
              placeholder={composer.placeholder}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            {composer.phone && (
              <span dir="ltr" className="pointer-events-none absolute inset-y-0 left-3 flex items-center font-latin text-sm text-muted-foreground tabular">
                +966
              </span>
            )}
          </div>
          <Button type="submit" className="size-12 shrink-0 p-0" aria-label={t('chat.send')} disabled={busy}>
            {rtl ? <ArrowLeft className="size-5" aria-hidden /> : <ArrowRight className="size-5" aria-hidden />}
          </Button>
        </div>
      </form>
    )
  }

  if (composer.kind === 'choice') {
    return (
      <div className={cn('grid max-h-[46dvh] gap-2.5 overflow-y-auto', composer.dense ? 'grid-cols-3' : 'grid-cols-2')} role="group" aria-label={composer.label}>
        {composer.choices.map(({ key, label, hint, icon: Icon }) => (
          <button
            key={key}
            type="button"
            disabled={busy}
            onClick={() => composer.onPick(key)}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 rounded-2xl border border-input bg-surface px-2 py-2 text-center transition-colors hover:border-primary hover:bg-primary-soft disabled:opacity-50',
              composer.dense ? 'min-h-12' : 'min-h-16',
            )}
          >
            <span className={cn('flex items-center gap-2 font-bold', composer.dense ? 'text-sm' : 'text-base')}>
              {Icon && <Icon className="size-5 text-primary" aria-hidden />}
              {label}
            </span>
            {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-2.5">
      {/* The panel scrolls inside its own box; its buttons stay put under it. */}
      <div className={cn('-mx-4 overflow-y-auto px-4', composer.tall ? 'max-h-[54dvh]' : 'max-h-[46dvh] pb-1')}>{composer.body}</div>
      <div className="space-y-1.5">
        <div className="flex gap-2">
          <Button className="h-12 flex-1 text-base" onClick={composer.onNext} loading={busy}>
            {composer.nextLabel}
          </Button>
          {composer.onAlt && composer.altLabel && (
            <Button variant="outline" className="h-12 shrink-0 px-4 text-base" onClick={composer.onAlt} disabled={busy}>
              {composer.altLabel}
            </Button>
          )}
        </div>
        {composer.note && <p className="text-center text-xs text-muted-foreground">{composer.note}</p>}
      </div>
    </div>
  )
}
