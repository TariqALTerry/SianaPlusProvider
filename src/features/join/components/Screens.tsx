import { CheckCircle2, Clock3, FileWarning, MailOpen, PartyPopper, RefreshCw } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { JoinRegistrationResponse } from '@/api/types'
import { PhoneField } from '@/components/PhoneField'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/label'
import { Spinner } from '@/components/States'
import { JoinScreen } from './Kit'

export function LoadingScreen() {
  const { t } = useTranslation('join')
  return (
    <JoinScreen>
      <div className="flex flex-col items-center gap-3 py-24 text-muted-foreground" role="status">
        <Spinner className="size-6" />
        <span>{t('loading')}</span>
      </div>
    </JoinScreen>
  )
}

export function FailedScreen({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { t } = useTranslation('join')
  return (
    <JoinScreen>
      <div className="space-y-4 py-16 text-center">
        <p className="text-base">{message}</p>
        <Button variant="outline" className="h-12 px-6 text-base" onClick={onRetry}>
          <RefreshCw /> {t('retry')}
        </Button>
      </div>
    </JoinScreen>
  )
}

/** No code, a wrong one or a stopped one: the same message, and no form (note 89). */
export function InviteOnlyScreen({ message }: { message?: string }) {
  const { t } = useTranslation('join')
  return (
    <JoinScreen>
      <div className="space-y-3 py-16 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
          <MailOpen className="size-7" aria-hidden />
        </span>
        <h1 className="text-xl font-bold">{t('invite.title')}</h1>
        <p className="text-base">{message || t('invite.body')}</p>
        <p className="text-sm text-muted-foreground">{t('invite.hint')}</p>
      </div>
    </JoinScreen>
  )
}

/** The code was used and this device does not hold the registration: the phone it was registered with opens it. */
export function ConfirmPhoneScreen({ onSubmit }: { onSubmit: (localDigits: string) => Promise<string | null> }) {
  const { t } = useTranslation('join')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(await onSubmit(phone))
    setBusy(false)
  }

  return (
    <JoinScreen>
      <form onSubmit={(e) => void submit(e)} className="space-y-5 py-6" noValidate>
        <div>
          <h1 className="text-xl font-bold">{t('confirm.title')}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t('confirm.body')}</p>
        </div>
        <Field label={t('basics.phone')} htmlFor="join-confirm-phone" required hint={t('basics.phoneHint')} error={error ?? undefined}>
          <PhoneField id="join-confirm-phone" className="h-12" value={phone} onChange={setPhone} aria-invalid={Boolean(error)} autoFocus />
        </Field>
        <Button type="submit" className="h-12 w-full text-base" loading={busy}>
          {t('confirm.submit')}
        </Button>
      </form>
    </JoinScreen>
  )
}

/** The end (note 98): the welcome, the request number, the call within 24 hours, and the papers still missing. */
export function DoneScreen({ registration, onUploadMissing }: { registration: JoinRegistrationResponse; onUploadMissing: () => void }) {
  const { t } = useTranslation('join')
  return (
    <JoinScreen>
      <div className="space-y-6 py-6 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary-soft text-primary">
          <PartyPopper className="size-8" aria-hidden />
        </span>
        <h1 className="text-2xl font-bold">{t('done.title')}</h1>

        <div className="rounded-2xl border bg-surface p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">{t('done.number')}</p>
          <p className="mt-1 font-latin text-3xl font-bold tracking-wide text-primary tabular" dir="ltr">
            {registration.number}
          </p>
        </div>

        <p className="flex items-center justify-center gap-2 text-lg font-semibold">
          <Clock3 className="size-5 text-primary" aria-hidden /> {t('done.call')}
        </p>

        {registration.waitlisted && (
          <p className="rounded-lg border border-tone-waiting/30 bg-tone-waiting-soft px-3 py-2.5 text-sm text-tone-waiting">{t('done.waitlist')}</p>
        )}

        {registration.documentsComplete ? (
          <p className="flex items-center justify-center gap-2 text-sm text-tone-success">
            <CheckCircle2 className="size-4" aria-hidden /> {t('done.papersComplete')}
          </p>
        ) : (
          registration.canUploadDocuments && (
            <div className="space-y-3 rounded-xl border border-tone-attention/30 bg-tone-attention-soft p-4 text-start">
              <p className="flex items-start gap-2 text-sm text-tone-attention">
                <FileWarning className="mt-0.5 size-4 shrink-0" aria-hidden /> {t('done.papersMissing')}
              </p>
              <Button variant="outline" className="h-12 w-full text-base" onClick={onUploadMissing}>
                {t('done.uploadMissing')}
              </Button>
            </div>
          )
        )}

        {/* Room for the status page link (note 101) once it exists. */}
        <p className="text-xs text-muted-foreground">{t('done.keepLink')}</p>
      </div>
    </JoinScreen>
  )
}
