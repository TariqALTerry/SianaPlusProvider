import { useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { toApiError, type ApiError } from '@/api/http'
import type { JoinRegistrationResponse, ProviderJoinDocumentType } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/States'
import { applyDocumentLanguage, i18next } from '@/i18n'
import { joinApi, joinKeys } from './api'
import { JoinScreen, Progress, StepFooter } from './components/Kit'
import { Landing } from './components/Landing'
import { ConfirmPhoneScreen, DoneScreen, FailedScreen, InviteOnlyScreen, LoadingScreen } from './components/Screens'
import { basicsCity, StepBasics, type BasicsDraft } from './components/StepBasics'
import { capacityRequest, EMPTY_CAPACITY, StepCapacity, type CapacityDraft } from './components/StepCapacity'
import { StepDistricts } from './components/StepDistricts'
import { StepPapers } from './components/StepPapers'
import { StepPrices } from './components/StepPrices'
import { StepServices } from './components/StepServices'
import {
  fieldErrorsOf,
  joinToken,
  keptPrices,
  needsReopen,
  nextStepAfter,
  normalizeCode,
  previousStepBefore,
  priceErrors,
  priceNumber,
  resumeStep,
  statusLink,
  statusToken,
  stepPosition,
  timeInput,
  type FieldErrors,
  type PriceDraft,
} from './logic'
import './i18n'

type View =
  | { kind: 'loading' }
  | { kind: 'failed'; message: string }
  | { kind: 'invite'; message?: string }
  | { kind: 'confirm' }
  | { kind: 'landing' }
  | { kind: 'step'; step: number; afterDone?: boolean }
  | { kind: 'done' }

const DEFAULT_STEPS = [1, 2, 3, 4, 5, 6]
const DEFAULT_MAX_PRICES = 3
const DEFAULT_MAX_PRICE = 100_000
const BUSY_CODES = new Set(['TooManyRequests', 'JoinTooManyAttempts'])

function basicsFrom(reg: JoinRegistrationResponse | null, cities: string[], defaultCity: string): BasicsDraft {
  const city = reg?.city ?? defaultCity
  const listed = cities.includes(city)
  return {
    fullName: reg?.fullName ?? '',
    phone: reg?.phone ?? '',
    type: reg?.type ?? null,
    companyName: reg?.companyName ?? '',
    city: listed ? city : defaultCity,
    otherCity: listed ? '' : city,
    useOtherCity: !listed,
  }
}

function pricesFrom(reg: JoinRegistrationResponse): PriceDraft[] {
  return reg.prices.map((p) => ({ serviceId: p.serviceId, price: String(p.price) }))
}

function capacityFrom(reg: JoinRegistrationResponse): CapacityDraft {
  const num = (n: number | null) => (n === null || n === undefined ? '' : String(n))
  return {
    ...EMPTY_CAPACITY,
    techniciansCount: num(reg.techniciansCount),
    hasWorkshop: reg.hasWorkshop,
    workshopAddress: reg.workshopAddress ?? '',
    hasTransportVehicle: reg.hasTransportVehicle,
    technicians: reg.technicians.map((r) => ({ name: r.name, phone: r.phone ?? '', specialty: r.specialty ?? '' })),
    yearsOfExperience: num(reg.yearsOfExperience),
    hasTools: reg.hasTools,
    hasCar: reg.hasCar,
    residency: reg.residency,
    worksWithCompany: reg.worksWithCompany,
    employerName: reg.employerName ?? '',
    workDays: reg.workDays,
    workFrom: timeInput(reg.workFrom),
    workTo: timeInput(reg.workTo),
  }
}

/**
 * `/join?code=PILOT-07` — «انضم لصيانة بلس» (PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT, owner notes 88–98). Public: outside
 * the session guard, no account, never the platform's sign-in token. Arabic, phone first. The code only opens the page;
 * the registration belongs to the device holding its random token (`localStorage`, `siana-join:<CODE>`), or to whoever
 * types the phone it was registered with. Each "التالي" saves its step on the server, so reopening the link continues
 * at the first unsaved step.
 */
export function JoinPage() {
  const { t } = useTranslation('join')
  const [params] = useSearchParams()
  const code = normalizeCode(params.get('code'))

  // Arabic for this visit only: `changeLanguage` from '@/i18n' would save the choice for the platform.
  useEffect(() => {
    void i18next.changeLanguage('ar')
    applyDocumentLanguage('ar')
  }, [])
  useEffect(() => {
    document.title = t('title')
  }, [t])

  const config = useQuery({ queryKey: joinKeys.config, queryFn: ({ signal }) => joinApi.config(signal), staleTime: 5 * 60_000 })
  const steps = config.data?.steps?.length ? config.data.steps : DEFAULT_STEPS
  const cities = config.data?.cities ?? []
  const maxPrices = config.data?.maxPrices || DEFAULT_MAX_PRICES
  const maxPrice = config.data?.maxPrice || DEFAULT_MAX_PRICE
  const defaultCity = config.data?.defaultCity ?? 'الرياض'

  const [view, setView] = useState<View>({ kind: 'loading' })
  const [reg, setReg] = useState<JoinRegistrationResponse | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [basics, setBasics] = useState<BasicsDraft>(() => basicsFrom(null, [], 'الرياض'))
  const [services, setServices] = useState<string[]>([])
  const [districts, setDistricts] = useState<string[]>([])
  const [capacity, setCapacity] = useState<CapacityDraft>(EMPTY_CAPACITY)
  const [prices, setPrices] = useState<PriceDraft[]>([])
  const [statusUrl, setStatusUrl] = useState<string | null>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const step = view.kind === 'step' ? view.step : null
  const catalog = useQuery({
    queryKey: joinKeys.catalog,
    queryFn: ({ signal }) => joinApi.catalog(signal),
    staleTime: 10 * 60_000,
    enabled: step !== null,
  })
  const districtList = useQuery({
    queryKey: joinKeys.districts,
    queryFn: ({ signal }) => joinApi.districts(signal),
    staleTime: 10 * 60_000,
    enabled: step !== null,
  })

  const messageOf = useCallback(
    (error: ApiError) => {
      if (error.errorCode && BUSY_CODES.has(error.errorCode)) return t('busy')
      if (error.status === 0) return t('loadFailed')
      return error.message
    },
    [t],
  )

  /** A registration arrived (resume, phone confirmed): fill every step from it and open the first unsaved one. */
  const adopt = useCallback(
    (registration: JoinRegistrationResponse) => {
      setReg(registration)
      setBasics(basicsFrom(registration, cities, defaultCity))
      setServices(registration.serviceIds)
      setDistricts(registration.districts)
      setCapacity(capacityFrom(registration))
      setPrices(pricesFrom(registration))
      const kept = statusToken.get(code)
      setStatusUrl(kept && registration.hasStatusLink ? statusLink(window.location.origin, kept) : null)
      setErrors({})
      setFormError(null)
      const at = resumeStep(steps, registration)
      setView(at === 'done' ? { kind: 'done' } : { kind: 'step', step: at })
    },
    [cities, code, defaultCity, steps],
  )

  const open = useCallback(async () => {
    setView({ kind: 'loading' })
    const stored = joinToken.get(code)
    try {
      const res = await joinApi.open(code, stored)
      if (res.state === 'Resume' && res.registration && stored) {
        setToken(stored)
        adopt(res.registration)
        return
      }
      if (stored) joinToken.clear(code)
      setToken(null)
      setReg(null)
      setView(res.state === 'ConfirmPhone' ? { kind: 'confirm' } : { kind: 'landing' })
    } catch (e) {
      const error = toApiError(e)
      setView(error.errorCode === 'JoinInviteOnly' ? { kind: 'invite', message: error.message } : { kind: 'failed', message: messageOf(error) })
    }
  }, [adopt, code, messageOf])

  // Open once the settings (steps, cities) are known; a failed settings read still opens with the defaults.
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current || config.isPending) return
    opened.current = true
    void open()
  }, [config.isPending, open])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [view])

  const begin = () => {
    setBasics((b) => (b.fullName || b.phone ? b : basicsFrom(null, cities, defaultCity)))
    setView({ kind: 'step', step: steps[0] })
  }

  /** Something the server refused that is not a field: the session is gone, the registration closed, or a plain error. */
  const handleFailure = async (e: unknown): Promise<void> => {
    const fields = fieldErrorsOf(e)
    if (fields) {
      setErrors(fields)
      return
    }
    if (needsReopen(e)) {
      joinToken.clear(code)
      setToken(null)
      await open()
      return
    }
    const error = toApiError(e)
    if (error.errorCode === 'JoinRegistrationClosed' && token) {
      try {
        adopt(await joinApi.me(token))
        return
      } catch {
        // fall through to the message
      }
    }
    setFormError(messageOf(error))
  }

  const saveStep = async (current: number) => {
    setErrors({})
    setFormError(null)
    if (current === 1 && !basics.type) {
      setErrors({ type: t('basics.typeRequired') })
      return
    }
    setBusy(true)
    try {
      let saved: JoinRegistrationResponse
      if (current === 1) {
        const body = {
          code,
          fullName: basics.fullName.trim(),
          phone: basics.phone,
          type: basics.type!,
          companyName: basics.type === 'Company' ? basics.companyName.trim() || null : null,
          city: basicsCity(basics),
        }
        if (token) {
          saved = await joinApi.saveBasics(token, body)
        } else {
          const session = await joinApi.start(body)
          joinToken.set(code, session.resumeToken)
          setToken(session.resumeToken)
          saved = session.registration
        }
        // A new type has other step-4 questions: the server dropped the old answers.
        if (reg && reg.type !== saved.type) setCapacity(capacityFrom(saved))
      } else if (current === 2) saved = await joinApi.saveServices(token!, services)
      else if (current === 3) saved = await joinApi.saveDistricts(token!, districts)
      else if (current === 4) saved = await joinApi.saveCapacity(token!, capacityRequest(reg!.type, capacity))
      else if (current === 5) {
        const sending = keptPrices(prices, reg?.serviceIds ?? services, maxPrices)
        const before = priceErrors(sending, maxPrice, t('prices.invalid'))
        if (Object.keys(before).length > 0) {
          setPrices(sending)
          setErrors(before)
          return
        }
        saved = await joinApi.savePrices(
          token!,
          sending.map((d) => ({ serviceId: d.serviceId, price: priceNumber(d.price)! })),
        )
        setPrices(pricesFrom(saved))
      } else return
      // Removing a service on step 2 dropped its price on the server.
      if (current === 2) setPrices(pricesFrom(saved))
      setReg(saved)
      const next = nextStepAfter(steps, current)
      setView(next ? { kind: 'step', step: next } : { kind: 'done' })
    } catch (e) {
      await handleFailure(e)
    } finally {
      setBusy(false)
    }
  }
  /** «تخطّي» on step 5: saves no prices (and drops any typed before), then moves on. */
  const skipPrices = async () => {
    setErrors({})
    setFormError(null)
    setBusy(true)
    try {
      const saved = await joinApi.savePrices(token!, [])
      setPrices([])
      setReg(saved)
      const next = nextStepAfter(steps, 5)
      setView(next ? { kind: 'step', step: next } : { kind: 'done' })
    } catch (e) {
      await handleFailure(e)
    } finally {
      setBusy(false)
    }
  }

  /** The status token comes back once: keep it on this device beside the resume token. */
  const keepStatus = (registration: JoinRegistrationResponse) => {
    if (!registration.statusToken) return
    statusToken.set(code, registration.statusToken)
    setStatusUrl(statusLink(window.location.origin, registration.statusToken))
  }

  const newStatusLink = async (): Promise<string | null> => {
    try {
      const saved = await joinApi.statusLink(token!)
      keepStatus(saved)
      setReg(saved)
      return null
    } catch (e) {
      if (needsReopen(e)) {
        await handleFailure(e)
        return null
      }
      return messageOf(toApiError(e))
    }
  }

  const finish = async (documentsLater: boolean) => {
    setErrors({})
    setFormError(null)
    setBusy(true)
    try {
      const saved = await joinApi.finish(token!, documentsLater)
      keepStatus(saved)
      setReg(saved)
      setView({ kind: 'done' })
    } catch (e) {
      await handleFailure(e)
    } finally {
      setBusy(false)
    }
  }

  const upload = async (type: ProviderJoinDocumentType, file: File, documentNumber: string | null) => {
    try {
      setReg(await joinApi.uploadDocument(token!, type, file, documentNumber))
    } catch (e) {
      if (needsReopen(e)) {
        await handleFailure(e)
        return
      }
      throw e
    }
  }
  const removePaper = async (id: string) => {
    try {
      setReg(await joinApi.removeDocument(token!, id))
    } catch (e) {
      if (needsReopen(e)) {
        await handleFailure(e)
        return
      }
      throw e
    }
  }

  const confirmPhone = async (phone: string): Promise<string | null> => {
    try {
      const session = await joinApi.confirmPhone(code ?? '', phone)
      joinToken.set(code, session.resumeToken)
      setToken(session.resumeToken)
      adopt(session.registration)
      return null
    } catch (e) {
      const fields = fieldErrorsOf(e)
      if (fields?.phone) return fields.phone
      const error = toApiError(e)
      if (error.errorCode === 'JoinInviteOnly') {
        setView({ kind: 'invite', message: error.message })
        return null
      }
      return messageOf(error)
    }
  }

  switch (view.kind) {
    case 'loading':
      return <LoadingScreen />
    case 'failed':
      return <FailedScreen message={view.message} onRetry={() => void open()} />
    case 'invite':
      return <InviteOnlyScreen message={view.message} />
    case 'confirm':
      return <ConfirmPhoneScreen onSubmit={confirmPhone} />
    case 'landing':
      return <Landing onStart={begin} resume={false} />
    case 'done':
      return reg ? (
        <DoneScreen
          registration={reg}
          onUploadMissing={() => setView({ kind: 'step', step: 6, afterDone: true })}
          statusUrl={statusUrl}
          onNewStatusLink={newStatusLink}
        />
      ) : (
        <LoadingScreen />
      )
  }

  const current = view.step
  const { index, total } = stepPosition(steps, current)
  const back = previousStepBefore(steps, current)
  const goBack = view.afterDone ? undefined : back ? () => setView({ kind: 'step', step: back }) : () => setView({ kind: 'landing' })

  let body
  let footer
  if (current === 6 && reg) {
    body = <StepPapers registration={reg} maxBytes={config.data?.maxFileBytes ?? 5 * 1024 * 1024} onUpload={upload} onRemove={removePaper} />
    footer = view.afterDone ? (
      <StepFooter onNext={() => setView({ kind: 'done' })} nextLabel={t('papers.backToDone')} error={formError} />
    ) : (
      <StepFooter
        onBack={goBack}
        onNext={() => void finish(false)}
        nextLabel={t('papers.finish')}
        busy={busy}
        error={formError}
        extra={
          <div className="space-y-1 text-center">
            <Button variant="ghost" className="h-11 w-full text-base text-primary" onClick={() => void finish(true)} disabled={busy}>
              {t('papers.later')}
            </Button>
            {!reg.documentsComplete && <p className="text-xs text-muted-foreground">{t('papers.missingNote')}</p>}
          </div>
        }
      />
    )
  } else {
    if (current === 1) {
      body = <StepBasics draft={basics} onChange={setBasics} cities={cities.length ? cities : [defaultCity]} errors={errors} savedType={reg?.type ?? null} />
    } else if (current === 2) {
      body = catalog.data ? (
        <StepServices categories={catalog.data.categories} selected={services} onChange={setServices} error={errors.serviceIds} />
      ) : (
        <ListState failed={catalog.isError} message={t('services.loadFailed')} onRetry={() => void catalog.refetch()} />
      )
    } else if (current === 3) {
      body = districtList.data ? (
        <StepDistricts
          districts={districtList.data.districts}
          selected={districts}
          onChange={setDistricts}
          waitlisted={reg?.waitlisted ?? false}
          error={errors.districts}
        />
      ) : (
        <ListState failed={districtList.isError} message={t('districts.loadFailed')} onRetry={() => void districtList.refetch()} />
      )
    } else if (current === 4 && reg) {
      body = <StepCapacity type={reg.type} draft={capacity} onChange={setCapacity} errors={errors} />
    } else if (current === 5 && reg) {
      body = catalog.data ? (
        <StepPrices
          categories={catalog.data.categories}
          serviceIds={reg.serviceIds}
          drafts={prices}
          onChange={(next) => {
            setPrices(next)
            setErrors({})
          }}
          max={maxPrices}
          errors={errors}
        />
      ) : (
        <ListState failed={catalog.isError} message={t('services.loadFailed')} onRetry={() => void catalog.refetch()} />
      )
    }
    footer =
      current === 5 ? (
        <StepFooter
          onBack={goBack}
          onNext={() => void saveStep(current)}
          busy={busy}
          error={formError}
          extra={
            <Button variant="ghost" className="h-11 w-full text-base text-primary" onClick={() => void skipPrices()} disabled={busy}>
              {t('prices.skip')}
            </Button>
          }
        />
      ) : (
        <StepFooter onBack={goBack} onNext={() => void saveStep(current)} busy={busy} error={formError} />
      )
  }

  return (
    <JoinScreen footer={footer}>
      <div className="space-y-6">
        <Progress index={index} total={total} title={t(`steps.${current}`)} hint={t(`stepHints.${current}`, { defaultValue: '' }) || undefined} />
        {body}
      </div>
    </JoinScreen>
  )
}

function ListState({ failed, message, onRetry }: { failed: boolean; message: string; onRetry: () => void }) {
  const { t } = useTranslation('join')
  if (!failed) {
    return (
      <div className="flex justify-center py-12" role="status">
        <Spinner className="size-6" />
      </div>
    )
  }
  return (
    <div className="space-y-3 py-10 text-center">
      <p>{message}</p>
      <Button variant="outline" className="h-12 px-6 text-base" onClick={onRetry}>
        {t('retry')}
      </Button>
    </div>
  )
}
