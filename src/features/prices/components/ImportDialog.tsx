import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ProviderPriceImportResponse } from '@/api/types'
import { ActionDialog } from '@/components/ActionDialog'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/ui/label'
import { useAction } from '@/hooks/useAction'
import { pricesApi, pricesKeys } from '../api'
import '../i18n'

/** Uploads the filled export. The result stays in the dialog, with the rows that had an error and why. */
export function ImportDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation('prices')
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<ProviderPriceImportResponse | null>(null)

  useEffect(() => {
    if (open) {
      setFile(null)
      setResult(null)
    }
  }, [open])

  const upload = useAction({
    mutationFn: (f: File) => pricesApi.importFile(f),
    invalidate: [pricesKeys.all],
    onSuccess: (r) => setResult(r),
  })

  return (
    <ActionDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('import.title')}
      description={t('import.hint')}
      confirmLabel={t('import.upload')}
      submitting={upload.isPending}
      submitDisabled={!file}
      error={upload.error}
      onSubmit={() => file && upload.mutate(file)}
      size="lg"
    >
      <Field label={t('import.choose')} htmlFor="prices-import-file" required>
        <Input
          id="prices-import-file"
          type="file"
          accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null)
            setResult(null)
          }}
        />
      </Field>
      {result && (
        <div className="space-y-2 rounded-md border p-3 text-sm" role="status">
          <p className="font-medium">{t('import.result', { saved: result.saved, unchanged: result.unchanged, skipped: result.skipped })}</p>
          {result.errors.length > 0 && (
            <div>
              <p className="text-tone-danger">{t('import.errors')}</p>
              <ul className="mt-1 max-h-48 space-y-1 overflow-y-auto text-xs">
                {result.errors.map((e) => (
                  <li key={`${e.row}-${e.message}`}>
                    <span className="ltr-nums font-mono">{t('import.row', { row: e.row })}</span> · {e.message}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </ActionDialog>
  )
}
