import { CheckCircle2, FileText, ImageIcon, Trash2, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toApiError } from '@/api/http'
import type { JoinDocumentInfo, JoinRegistrationResponse, ProviderJoinDocumentType } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { useLang } from '@/hooks/useLang'
import { enumLabel } from '@/i18n/enums'
import { cn } from '@/lib/utils'
import { fieldErrorsOf, fileSize, megabytes, PAPER_ACCEPT, paperProblem, paperSlots, type PaperSlot } from '../logic'
import { bigInput, FieldError } from './Kit'

/**
 * Step 6 (note 97): optional papers, a PDF or a picture up to 5 MB each. Each upload goes straight to the server; a new
 * file of the same kind replaces the old one. The files never come back to this page: it shows the kind and size only.
 */
export function StepPapers({
  registration,
  maxBytes,
  onUpload,
  onRemove,
}: {
  registration: JoinRegistrationResponse
  maxBytes: number
  onUpload: (type: ProviderJoinDocumentType, file: File, documentNumber: string | null) => Promise<void>
  onRemove: (id: string) => Promise<void>
}) {
  const { t } = useTranslation('join')
  const slots = paperSlots(registration.type)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{t('papers.rules', { mb: megabytes(maxBytes) })}</p>
      {slots.map((slot) => (
        <PaperCard
          key={slot.type}
          slot={slot}
          doc={registration.documents.find((d) => d.type === slot.type) ?? null}
          maxBytes={maxBytes}
          disabled={!registration.canUploadDocuments}
          onUpload={onUpload}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}

function PaperCard({
  slot,
  doc,
  maxBytes,
  disabled,
  onUpload,
  onRemove,
}: {
  slot: PaperSlot
  doc: JoinDocumentInfo | null
  maxBytes: number
  disabled: boolean
  onUpload: (type: ProviderJoinDocumentType, file: File, documentNumber: string | null) => Promise<void>
  onRemove: (id: string) => Promise<void>
}) {
  const { t } = useTranslation('join')
  const { lang } = useLang()
  const input = useRef<HTMLInputElement>(null)
  const [number, setNumber] = useState(doc?.documentNumber ?? '')
  const [busy, setBusy] = useState<'upload' | 'remove' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [numberError, setNumberError] = useState<string | undefined>()
  const id = `join-paper-${slot.type}`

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
    setBusy('upload')
    try {
      await onUpload(slot.type, file, slot.withNumber ? number.trim() || null : null)
    } catch (e) {
      const fields = fieldErrorsOf(e)
      if (fields?.documentNumber) setNumberError(fields.documentNumber)
      else setError(toApiError(e).message)
    } finally {
      setBusy(null)
    }
  }

  const remove = async () => {
    if (!doc) return
    setError(null)
    setBusy('remove')
    try {
      await onRemove(doc.id)
    } catch (e) {
      setError(toApiError(e).message)
    } finally {
      setBusy(null)
    }
  }

  const sizeLabel = (bytes: number) => {
    const size = fileSize(bytes)
    return 'kb' in size ? t('papers.sizeKb', { kb: size.kb }) : t('papers.size', { mb: size.mb })
  }
  const Kind = doc?.kind === 'pdf' ? FileText : ImageIcon
  return (
    <section className={cn('space-y-3 rounded-xl border bg-surface p-4', doc && 'border-tone-success/40')} aria-labelledby={id}>
      <div className="flex items-start justify-between gap-2">
        <h2 id={id} className="font-semibold leading-snug">
          {enumLabel('ProviderJoinDocumentType', slot.type, lang)}
        </h2>
        <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-xs font-medium', slot.required ? 'bg-muted' : 'bg-muted text-muted-foreground')}>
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
            disabled={disabled}
            onChange={(e) => setNumber(e.target.value)}
            aria-invalid={Boolean(numberError)}
          />
        </Field>
      )}

      {doc && (
        <div className="flex items-center gap-3 rounded-lg bg-tone-success-soft px-3 py-2 text-sm text-tone-success">
          <CheckCircle2 className="size-5 shrink-0" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="font-medium">{t('papers.uploaded')}</span>
            <span className="ms-1 inline-flex items-center gap-1 text-xs">
              · <Kind className="size-3.5" aria-hidden /> {doc.kind === 'pdf' ? t('papers.pdf') : t('papers.image')} ·{' '}
              <span className="tabular">{sizeLabel(doc.sizeBytes)}</span>
            </span>
          </span>
        </div>
      )}

      <input ref={input} type="file" accept={PAPER_ACCEPT} className="sr-only" tabIndex={-1} onChange={(e) => void pick(e.target.files?.[0])} />
      <div className="flex gap-2">
        <Button
          variant={doc ? 'outline' : 'default'}
          className="h-12 flex-1 text-base"
          onClick={() => input.current?.click()}
          loading={busy === 'upload'}
          disabled={disabled || busy !== null}
        >
          {busy !== 'upload' && <Upload />}
          {busy === 'upload' ? t('papers.uploading') : doc ? t('papers.replace') : t('papers.upload')}
        </Button>
        {doc && (
          <Button
            variant="destructive-outline"
            className="h-12 shrink-0 px-4 text-base"
            onClick={() => void remove()}
            loading={busy === 'remove'}
            disabled={disabled || busy !== null}
            aria-label={t('papers.remove')}
          >
            {busy !== 'remove' && <Trash2 />}
          </Button>
        )}
      </div>
      <FieldError message={error ?? undefined} />
    </section>
  )
}
