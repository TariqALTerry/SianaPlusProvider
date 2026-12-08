import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, CheckCircle2, Clock3, FileWarning, Link2Off, MapPinned, RefreshCw, Upload, XCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toApiError } from '@/api/http'
import type { JoinStatusResponse, ProviderJoinDocumentType } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { useLang } from '@/hooks/useLang'
import { applyDocumentLanguage, i18next } from '@/i18n'
import { enumLabel } from '@/i18n/enums'
import { cn } from '@/lib/utils'
import { joinApi, joinKeys } from './api'
import { bigInput, FieldError, JoinScreen } from './components/Kit'
import { LoadingScreen } from './components/Screens'
import { fieldErrorsOf, megabytes, PAPER_ACCEPT, paperProblem, paperSlots, tokenFromHash, type PaperSlot, type StageState } from './logic'
import './i18n'

const BUSY_CODES = new Set(['TooManyRequests', 'JoinTooManyAttempts'])

/**
 * `/join/status#<token>` — the applicant's private status page (note 101, PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT §8). No
 * sign-in: the token after `#` (never sent to a server log) opens it, and it is not the invite code nor the form's token.
 * Shows the seven stages and where the request is, never the team's notes, history or rejection reason. A missing paper
 * can be added from here; a paper already sent is never replaced, removed or shown.
 */
export function StatusPage() {
  const { t } = useTranslation('join')
  const token = tokenFromHash(window.location.hash)

  useEffect(() => {
    void i18next.changeLanguage('ar')
    applyDocumentLanguage('ar')
  }, [])
  useEffect(() => {
    document.title = t('status.title')
  }, [t])

  const status = useQuery({
    queryKey: joinKeys.status(token ?? ''),
    queryFn: ({ signal }) => joinApi.status(token!, signal),
    enabled: token !== null,
    retry: (count, e) => count < 2 && toApiError(e).status !== 404,
  })

  if (!token) return <InvalidLink />
  if (status.isPending) return <LoadingScreen />
  if (status.isError) {
    const error = toApiError(status.error)
    if (error.errorCode === 'JoinStatusLinkInvalid' || error.status === 404) return <InvalidLink />
    return (
      <JoinScreen>
        <div className="space-y-4 py-16 text-center">
          <p className="text-base">{error.errorCode && BUSY_CODES.has(error.errorCode) ? t('busy') : t('loadFailed')}</p>
          <Button variant="outline" className="h-12 px-6 text-base" onClick={() => void status.refetch()}>
            <RefreshCw /> {t('retry')}
          </Button>
        </div>
      </JoinScreen>
    )
  }
  return <StatusView token={token} status={status.data} />
}

function InvalidLink() {
  const { t } = useTranslation('join')
  return (
    <JoinScreen>
      <div className="space-y-3 py-16 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Link2Off className="size-7" aria-hidden />
        </span>
        <h1 className="text-xl font-bold">{t('status.invalidTitle')}</h1>
        <p className="text-base">{t('status.invalidBody')}</p>
      </div>
    </JoinScreen>
  )
}

function StatusView({ token, status }: { token: string; status: JoinStatusResponse }) {
  const { t } = useTranslation('join')
  const { lang } = useLang()
  const changed = status.statusChangedAt ? new Date(status.statusChangedAt) : null

  return (
    <JoinScreen>
      <div className="space-y-6 py-4">
        <div>
          <h1 className="text-2xl font-bold">{t('status.hello', { name: status.firstName })}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('status.number')}{' '}
            <span className="font-latin font-semibold text-foreground tabular" dir="ltr">
              {status.number}
            </span>
          </p>
        </div>

        {status.rejected ? (
          <Banner tone="danger" icon={XCircle} title={t('status.rejectedTitle')} body={t('status.rejectedBody')} />
        ) : status.waitlisted ? (
          <Banner tone="waiting" icon={MapPinned} title={t('status.waitlistTitle')} body={t('status.waitlistBody')} />
        ) : (
          <section aria-labelledby="join-stages" className="rounded-2xl border bg-surface p-4 shadow-sm">
            <h2 id="join-stages" className="mb-4 font-semibold">
              {t('status.stagesTitle')}
            </h2>
            <ol className="space-y-0">
              {status.stages.map((s, i) => (
                <Stage
                  key={s.status}
                  label={t(`status.stages.${s.status}`)}
                  state={s.state as StageState}
                  last={i === status.stages.length - 1}
                />
              ))}
            </ol>
            {changed && (
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock3 className="size-3.5" aria-hidden />
                {t('status.updated', {
                  date: changed.toLocaleDateString(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Riyadh' }),
                })}
              </p>
            )}
          </section>
        )}

        <Papers token={token} status={status} lang={lang} />
        <p className="text-center text-xs text-muted-foreground">{t('status.keepLink')}</p>
      </div>
    </JoinScreen>
  )
}

function Banner({ tone, icon: Icon, title, body }: { tone: 'danger' | 'waiting'; icon: typeof XCircle; title: string; body: string }) {
  return (
    <div
      className={cn(
        'space-y-1 rounded-xl border p-4',
        tone === 'danger' ? 'border-destructive/30 bg-destructive-soft text-destructive' : 'border-tone-waiting/30 bg-tone-waiting-soft text-tone-waiting',
      )}
      role="status"
    >
      <p className="flex items-center gap-2 font-semibold">
        <Icon className="size-5 shrink-0" aria-hidden /> {title}
      </p>
      <p className="text-sm">{body}</p>
    </div>
  )
}

function Stage({ label, state, last }: { label: string; state: StageState; last: boolean }) {
  const { t } = useTranslation('join')
  return (
    <li className="relative flex gap-3 pb-5 last:pb-0" aria-current={state === 'current' ? 'step' : undefined}>
      {!last && (
        <span
          className={cn('absolute start-[0.9rem] top-8 h-[calc(100%-2rem)] w-0.5', state === 'done' ? 'bg-primary' : 'bg-border')}
          aria-hidden
        />
      )}
      <span
        className={cn(
          'relative flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold',
          state === 'done' && 'border-primary bg-primary text-primary-foreground',
          state === 'current' && 'border-primary bg-primary-soft text-primary ring-4 ring-primary/15',
          state === 'upcoming' && 'border-border bg-surface text-muted-foreground',
        )}
        aria-hidden
      >
        {state === 'done' ? <Check className="size-4" /> : state === 'current' ? <span className="size-2 rounded-full bg-primary" /> : null}
      </span>
      <div className="min-w-0 pt-0.5">
        <p className={cn('leading-snug', state === 'upcoming' ? 'text-muted-foreground' : 'font-semibold', state === 'current' && 'text-primary')}>
          {label}
        </p>
        {state === 'current' && <p className="text-xs text-primary">{t('status.here')}</p>}
        <span className="sr-only">{t(`status.state.${state}`)}</span>
      </div>
    </li>
  )
}

/** The papers: their kinds and dates only; a kind not sent yet can be added while the request is open. */
function Papers({ token, status, lang }: { token: string; status: JoinStatusResponse; lang: 'ar' | 'en' }) {
  const { t } = useTranslation('join')
  const sent = new Map(status.documents.map((d) => [d.type, d.uploadedAt]))
  const slots = paperSlots(status.type).filter((s) => status.allowedDocuments.includes(s.type))
  if (status.rejected && sent.size === 0) return null

  return (
    <section aria-labelledby="join-papers" className="space-y-3">
      <h2 id="join-papers" className="font-semibold">
        {t('status.papersTitle')}
      </h2>
      {status.missingDocuments.length > 0 && status.canUploadDocuments && (
        <p className="flex items-start gap-2 rounded-lg border border-tone-attention/30 bg-tone-attention-soft px-3 py-2.5 text-sm text-tone-attention">
          <FileWarning className="mt-0.5 size-4 shrink-0" aria-hidden /> {t('status.papersMissing')}
        </p>
      )}
      {slots.map((slot) =>
        sent.has(slot.type) ? (
          <div key={slot.type} className="flex items-center gap-3 rounded-xl border border-tone-success/40 bg-surface p-4">
            <CheckCircle2 className="size-5 shrink-0 text-tone-success" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-medium leading-snug">{enumLabel('ProviderJoinDocumentType', slot.type, lang)}</p>
              <p className="text-xs text-muted-foreground">
                {t('status.received', {
                  date: new Date(sent.get(slot.type)!).toLocaleDateString(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', {
                    day: 'numeric',
                    month: 'long',
                    timeZone: 'Asia/Riyadh',
                  }),
                })}
              </p>
            </div>
          </div>
        ) : status.canUploadDocuments ? (
          <AddPaper key={slot.type} token={token} slot={slot} maxBytes={status.maxFileBytes} lang={lang} />
        ) : null,
      )}
      {status.canUploadDocuments && <p className="text-xs text-muted-foreground">{t('papers.rules', { mb: megabytes(status.maxFileBytes) })}</p>}
    </section>
  )
}

function AddPaper({ token, slot, maxBytes, lang }: { token: string; slot: PaperSlot; maxBytes: number; lang: 'ar' | 'en' }) {
  const { t } = useTranslation('join')
  const queryClient = useQueryClient()
  const input = useRef<HTMLInputElement>(null)
  const [number, setNumber] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [numberError, setNumberError] = useState<string | undefined>()
  const id = `join-status-paper-${slot.type}`

  const pick = async (file: File | undefined) => {
    if (input.current) input.current.value = ''
    if (!file) return
    const problem = paperProblem(file, maxBytes)
    if (problem) {
      setError(t(`papers.${problem}`, { mb: megabytes(maxBytes) }))
      return
    }
    setError(null)
    setNumberError(undefined)
    setBusy(true)
    try {
      const next = await joinApi.uploadFromStatus(token, slot.type as ProviderJoinDocumentType, file, slot.withNumber ? number.trim() || null : null)
      queryClient.setQueryData(joinKeys.status(token), next)
    } catch (e) {
      const fields = fieldErrorsOf(e)
      if (fields?.documentNumber) setNumberError(fields.documentNumber)
      else {
        const apiError = toApiError(e)
        setError(apiError.errorCode && BUSY_CODES.has(apiError.errorCode) ? t('busy') : apiError.message)
        // Sent from another device meanwhile, or the request closed: show the page as it is now.
        if (apiError.errorCode === 'JoinDocumentAlreadyUploaded' || apiError.errorCode === 'JoinDocumentsClosed')
          void queryClient.invalidateQueries({ queryKey: joinKeys.status(token) })
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="space-y-3 rounded-xl border bg-surface p-4" aria-labelledby={id}>
      <div className="flex items-start justify-between gap-2">
        <h3 id={id} className="font-semibold leading-snug">
          {enumLabel('ProviderJoinDocumentType', slot.type, lang)}
        </h3>
        <span className={cn('shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-medium', !slot.required && 'text-muted-foreground')}>
          {slot.required ? t('papers.required') : t('papers.optional')}
        </span>
      </div>
      {slot.withNumber && (
        <Field label={t('papers.number')} htmlFor={`${id}-number`} optional hint={t('papers.numberHint')} error={numberError}>
          <Input
            id={`${id}-number`}
            dir="ltr"
            inputMode="numeric"
            className={cn(bigInput, 'font-latin tabular')}
            maxLength={30}
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            aria-invalid={Boolean(numberError)}
          />
        </Field>
      )}
      <input ref={input} type="file" accept={PAPER_ACCEPT} className="sr-only" tabIndex={-1} onChange={(e) => void pick(e.target.files?.[0])} />
      <Button className="h-12 w-full text-base" onClick={() => input.current?.click()} loading={busy} disabled={busy}>
        {!busy && <Upload />}
        {busy ? t('papers.uploading') : t('papers.upload')}
      </Button>
      <FieldError message={error ?? undefined} />
    </section>
  )
}
