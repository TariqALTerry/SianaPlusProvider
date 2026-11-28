import { useQuery } from '@tanstack/react-query'
import type { ColumnDef } from '@tanstack/react-table'
import { Download, Percent as PercentIcon, Save, Sparkles, Upload, Undo2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { listQueryOptions, LOOKUP_STALE_TIME } from '@/api/queryClient'
import type { ProviderPriceRowResponse } from '@/api/types'
import { DataTable } from '@/components/DataTable'
import { QuickTabs, SearchInput } from '@/components/Filters'
import { Money } from '@/components/Format'
import { PageHeader } from '@/components/PageHeader'
import { InlineError } from '@/components/States'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input, Select } from '@/components/ui/input'
import { useAssistantPanel } from '@/features/assistant-panel/store'
import { useAction } from '@/hooks/useAction'
import { useLang } from '@/hooks/useLang'
import { useUrlState } from '@/hooks/useUrlState'
import { saveBlob } from '@/lib/download'
import { formatRelative } from '@/lib/format'
import { pricesApi, pricesKeys, type PriceListParams } from './api'
import { AdjustDialog } from './components/AdjustDialog'
import { ImportDialog } from './components/ImportDialog'
import { changedItems, lineKey, parsePrice, STALE_AFTER_DAYS } from './logic'
import './i18n'

const schema = { tab: 'all', category: '', area: '', search: '', page: 1, pageSize: 25 }

/** The area filter's value: "" every line, "*" the whole cities only, or "city|district". */
const WHOLE = '*'

/**
 * `/prices` (PROVIDER-PRICES-PROVIDER-PLATFORM-PROMPT §2): the organization's own price for each service it can do in each
 * area of its coverage. Any price is accepted; next to it, the approved price there and the net after commission, both from
 * the server. Edits are kept until «حفظ», which sends only the lines that changed.
 */
export function PricesPage() {
  const { t, i18n } = useTranslation('prices')
  const { pick } = useLang()
  const { state, set } = useUrlState(schema)
  const [edits, setEdits] = useState<Record<string, string>>({})
  const [adjustOpen, setAdjustOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const ask = useAssistantPanel((s) => s.ask)

  const [city, district] = state.area && state.area !== WHOLE ? state.area.split('|') : [undefined, undefined]
  const params: PriceListParams = {
    categoryId: state.category || undefined,
    city: city || undefined,
    district: state.area && state.area !== WHOLE ? district || undefined : undefined,
    wholeCityOnly: state.area === WHOLE || (city !== undefined && !district) ? true : undefined,
    search: state.search || undefined,
    missingOnly: state.tab === 'missing' ? true : undefined,
    page: state.page,
    pageSize: state.pageSize,
  }

  const options = useQuery({ queryKey: pricesKeys.options(), queryFn: ({ signal }) => pricesApi.options(signal), staleTime: LOOKUP_STALE_TIME })
  const list = useQuery({ queryKey: pricesKeys.list(params), queryFn: ({ signal }) => pricesApi.list(params, signal), ...listQueryOptions })
  // The same request, read as the table's page (one fetch: same key).
  const table = useQuery({ queryKey: pricesKeys.list(params), queryFn: ({ signal }) => pricesApi.list(params, signal), ...listQueryOptions, select: (d) => d.page })
  const rows = useMemo(() => list.data?.page.items ?? [], [list.data])
  const canEdit = list.data?.canEdit ?? true

  // Edits on lines of other pages stay until saved; the save sends what changed on the lines loaded now.
  const pending = changedItems(edits, rows)
  const editedCount = Object.keys(edits).length

  const save = useAction({
    mutationFn: () => pricesApi.save({ items: pending }),
    invalidate: [pricesKeys.all],
    success: (r) => t('saved', { saved: r.saved, cleared: r.cleared }),
    onSuccess: () => setEdits({}),
  })

  const download = async () => {
    try {
      saveBlob(await pricesApi.exportFile('xlsx'), 'my-prices.xlsx')
    } catch {
      toast.error(t('errors.generic', { ns: 'translation' }))
    }
  }

  const columns = useMemo<ColumnDef<ProviderPriceRowResponse, unknown>[]>(
    () => [
      {
        id: 'service',
        header: t('col.service'),
        meta: { alwaysVisible: true, cardTitle: true },
        cell: ({ row: { original: r } }) => (
          <div className="min-w-0">
            <div className="truncate font-medium">{pick(r.serviceNameAr, r.serviceNameEn)}</div>
            <div className="truncate text-xs text-muted-foreground">
              {r.subcategoryNameAr}
              {r.priceUnitAr && <> · {t('perUnit', { unit: r.priceUnitAr })}</>}
            </div>
          </div>
        ),
      },
      {
        id: 'area',
        header: t('col.area'),
        cell: ({ row: { original: r } }) => (
          <span className="text-sm">
            {r.city}
            <span className="text-muted-foreground"> · {r.district ?? t('wholeCity')}</span>
          </span>
        ),
      },
      {
        id: 'mine',
        header: t('col.mine'),
        meta: { alwaysVisible: true },
        cell: ({ row: { original: r } }) => {
          const key = lineKey(r)
          const value = edits[key] ?? (r.price != null ? String(r.price) : '')
          const invalid = edits[key] !== undefined && Number.isNaN(parsePrice(edits[key]))
          const dirty = edits[key] !== undefined && !invalid && parsePrice(edits[key]) !== (r.price ?? null)
          return (
            <Input
              id={`price-${key}`}
              inputMode="decimal"
              dir="ltr"
              className={`ltr-nums h-8 w-28 ${dirty ? 'border-primary bg-primary/5' : ''} ${invalid ? 'border-destructive' : ''}`}
              value={value}
              placeholder={t('pricePlaceholder')}
              disabled={!canEdit}
              aria-invalid={invalid || undefined}
              aria-label={`${t('col.mine')} · ${pick(r.serviceNameAr, r.serviceNameEn)} · ${r.city} ${r.district ?? ''}`}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setEdits((prev) => ({ ...prev, [key]: e.target.value }))}
            />
          )
        },
      },
      {
        id: 'platform',
        header: t('col.platform'),
        meta: { align: 'end' },
        cell: ({ row: { original: r } }) =>
          r.platformPrice != null ? <Money value={r.platformPrice} /> : <span className="text-xs text-muted-foreground">{t('onSite')}</span>,
      },
      {
        id: 'net',
        header: t('col.net'),
        meta: { align: 'end' },
        cell: ({ row: { original: r } }) => (r.netAmount != null ? <Money value={r.netAmount} className="font-semibold" /> : <span className="text-muted-foreground">—</span>),
      },
      {
        id: 'updated',
        header: t('col.updated'),
        meta: { cardHidden: true },
        cell: ({ row: { original: r } }) =>
          r.updatedAt ? (
            <span className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              {formatRelative(r.updatedAt, i18n.language)}
              {(r.daysSinceUpdate ?? 0) > STALE_AFTER_DAYS && <Badge tone="attention">{t('stale')}</Badge>}
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">{t('notFilled')}</span>
          ),
      },
    ],
    [t, pick, edits, canEdit, i18n.language],
  )

  const areas = options.data?.areas ?? []
  const filtered = !!(state.search || state.category || state.area || state.tab !== 'all')

  return (
    <>
      <PageHeader
        title={t('title')}
        description={t('description')}
        meta={list.data ? <Badge tone="info">{t('progress', { priced: list.data.pricedCount, total: list.data.lineCount })}</Badge> : undefined}
        actions={
          canEdit ? (
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => ask(t('askQuestion'))}>
                <Sparkles /> {t('actions.askAssistant')}
              </Button>
              <Button variant="outline" onClick={download}>
                <Download /> {t('actions.export')}
              </Button>
              <Button variant="outline" onClick={() => setImportOpen(true)}>
                <Upload /> {t('actions.import')}
              </Button>
              <Button variant="outline" onClick={() => setAdjustOpen(true)}>
                <PercentIcon /> {t('actions.adjust')}
              </Button>
            </div>
          ) : undefined
        }
      />

      <div className="mb-3 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <QuickTabs
          value={state.tab}
          onChange={(tab) => set({ tab })}
          tabs={[
            { key: 'all', label: t('tabs.all') },
            { key: 'missing', label: t('tabs.missing') },
          ]}
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <Select id="prices-category" aria-label={t('allCategories')} value={state.category} onChange={(e) => set({ category: e.target.value })} className="sm:w-48">
            <option value="">{t('allCategories')}</option>
            {(options.data?.categories ?? []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameAr} ({c.serviceCount})
              </option>
            ))}
          </Select>
          <Select id="prices-area" aria-label={t('allAreas')} value={state.area} onChange={(e) => set({ area: e.target.value })} className="sm:w-56">
            <option value="">{t('allAreas')}</option>
            <option value={WHOLE}>{t('wholeCities')}</option>
            {areas.map((a) => (
              <option key={`${a.city}|${a.district ?? ''}`} value={`${a.city}|${a.district ?? ''}`}>
                {a.label}
              </option>
            ))}
          </Select>
          <SearchInput value={state.search} onChange={(search) => set({ search })} placeholder={t('search')} />
        </div>
      </div>

      {canEdit && editedCount > 0 && (
        <div className="sticky top-2 z-10 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/40 bg-card p-3 shadow-sm">
          <span className="text-sm font-medium">{t('changed', { count: pending.length })}</span>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setEdits({})} disabled={save.isPending}>
              <Undo2 /> {t('actions.discard')}
            </Button>
            <Button onClick={() => save.mutate()} disabled={pending.length === 0 || save.isPending}>
              <Save /> {t('actions.save')}
            </Button>
          </div>
          {save.error ? <InlineError error={save.error} className="w-full" /> : null}
        </div>
      )}

      <DataTable
        id="provider-prices"
        columns={columns}
        query={table}
        page={state.page}
        pageSize={state.pageSize}
        onPageChange={(page) => set({ page })}
        onPageSizeChange={(pageSize) => set({ pageSize })}
        getRowId={lineKey}
        filtered={filtered}
        onClearFilters={() => set({ search: '', category: '', area: '', tab: 'all' })}
        emptyTitle={
          filtered ? (
            t('emptyFiltered')
          ) : (
            <span>
              {t('empty')}{' '}
              <Link className="text-primary underline" to="/organization">
                {t('coverageLink')}
              </Link>
            </span>
          )
        }
      />

      <p className="mt-3 text-sm text-muted-foreground">{t('note')}</p>

      {canEdit && <AdjustDialog open={adjustOpen} onOpenChange={setAdjustOpen} categories={options.data?.categories ?? []} areas={areas} />}
      {canEdit && <ImportDialog open={importOpen} onOpenChange={setImportOpen} />}
    </>
  )
}
