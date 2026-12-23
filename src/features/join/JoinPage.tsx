import { useQuery } from '@tanstack/react-query'
import { Building2, Wrench } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { toApiError, type ApiError } from '@/api/http'
import type { JoinRegistrationResponse, ProviderJoinDocumentType } from '@/api/types'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/States'
import { enumLabel } from '@/i18n/enums'
import { joinApi, joinKeys } from './api'
import {
  closesStep,
  filledPrices,
  firstQuestionOf,
  kindOf,
  localPhone,
  nextQuestion,
  previousQuestion,
  questionPosition,
  questionsFor,
  refusedQuestion,
  STEP_OF,
  suggestedPrices,
  textProblem,
  type Answers,
  type Question,
} from './chat'
import { Chat, type ChatChoice, type ChatMessage, type Composer, type FileRow } from './components/Chat'
import { JoinScreen, StepFooter } from './components/Kit'
import { Landing } from './components/Landing'
import { ConfirmPhoneScreen, DoneScreen, FailedScreen, InviteOnlyScreen, LoadingScreen } from './components/Screens'
import { StepDistricts } from './components/StepDistricts'
import { StepPapers } from './components/StepPapers'
import { StepPrices } from './components/StepPrices'
import { StepServices } from './components/StepServices'
import { WorkHours } from './components/WorkHours'
import {
  basicsCity,
  capacityRequest,
  EMPTY_CAPACITY,
  fieldErrorsOf,
  isPilotCity,
  joinToken,
  keptPrices,
  listSeparator,
  localName,
  needsReopen,
  normalizeCode,
  priceNumber,
  resumeStep,
  specialtyNames,
  statusLink,
  statusToken,
  timeInput,
  wholeNumber,
  type BasicsDraft,
  type CapacityDraft,
  type FieldErrors,
  type PriceDraft,
} from './logic'
import './i18n'
import { joinLanguage, showJoinLanguage, useJoinLanguage } from './language'

type View =
  | { kind: 'loading' }
  | { kind: 'failed'; message: string }
  | { kind: 'invite'; message?: string }
  | { kind: 'confirm' }
  | { kind: 'landing' }
  | { kind: 'chat' }
  /** The papers again, from the end screen. */
  | { kind: 'papers' }
  | { kind: 'done' }

const DEFAULT_STEPS = [1, 2, 3, 4, 5, 6]
const DEFAULT_MAX_PRICES = 3
const DEFAULT_MAX_PRICE = 100_000
const BUSY_CODES = new Set(['TooManyRequests', 'JoinTooManyAttempts'])
const OTHER_CITY = '__other'
type YesNoQuestion = 'hasWorkshop' | 'hasTransportVehicle' | 'hasTools' | 'hasCar' | 'worksWithCompany'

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

/** The answers that shape the question list; a saved registration decides the waiting list, else the typed city. */
function answersOf(b: BasicsDraft, c: CapacityDraft, waitlisted?: boolean): Answers {
  return {
    type: b.type,
    useOtherCity: b.useOtherCity,
    waitlisted: waitlisted ?? !isPilotCity(basicsCity(b)),
    hasWorkshop: c.hasWorkshop,
    residency: c.residency,
    worksWithCompany: c.worksWithCompany,
  }
}

const firstName = (fullName: string) => fullName.trim().split(/\s+/)[0] ?? ''

/**
 * `/join` (and `/join?code=PILOT-07`) — «انضم لصيانة بلس» (PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT, owner notes 88–98).
 * Public: outside the session guard, no account, never the platform's sign-in token. Arabic, phone first. The page opens
 * on the providers' introduction; every button there opens the application, asked as a conversation: one question at a
 * time, each of the server's steps saved when its last question is answered. The registration belongs to the device
 * holding its random token (`localStorage`), so reopening the page continues at the first unsaved step.
 */
export function JoinPage() {
  const { t } = useTranslation('join')
  const [params] = useSearchParams()
  const code = normalizeCode(params.get('code'))

  // The page's own language (the device's, or the visitor's choice here): `changeLanguage` from '@/i18n' would save it
  // as the platform's.
  const { lang } = useJoinLanguage()
  useEffect(() => {
    showJoinLanguage(joinLanguage())
  }, [])
  useEffect(() => {
    document.title = t('title')
  }, [t])

  const config = useQuery({ queryKey: joinKeys.config, queryFn: ({ signal }) => joinApi.config(signal), staleTime: 5 * 60_000 })
  const steps = config.data?.steps?.length ? config.data.steps : DEFAULT_STEPS
  const cities = useMemo(() => config.data?.cities ?? [], [config.data])
  const maxPrices = config.data?.maxPrices || DEFAULT_MAX_PRICES
  const maxPrice = config.data?.maxPrice || DEFAULT_MAX_PRICE
  const defaultCity = config.data?.defaultCity ?? 'الرياض'
  // A city is stored and sent by its Arabic name; a page in English shows the name `cityOptions` gives it.
  const cityLabel = (city: string) => localName(lang, city, config.data?.cityOptions?.find((o) => o.name === city)?.nameEn)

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

  // The conversation.
  const [question, setQuestion] = useState<Question>('fullName')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  /** The server refused an answer of the step: answering it again saves the step at once. */
  const [fixing, setFixing] = useState(false)
  const seq = useRef(0)
  const say = useCallback((from: ChatMessage['from'], text: string, tone?: ChatMessage['tone']) => {
    seq.current += 1
    const message: ChatMessage = { id: seq.current, from, text, tone }
    setMessages((all) => [...all, message])
  }, [])

  // The sections show on the introduction too, so the catalog loads with the page.
  const catalog = useQuery({ queryKey: joinKeys.catalog, queryFn: ({ signal }) => joinApi.catalog(signal), staleTime: 10 * 60_000 })
  const districtList = useQuery({
    queryKey: joinKeys.districts,
    queryFn: ({ signal }) => joinApi.districts(signal),
    staleTime: 10 * 60_000,
    enabled: view.kind === 'chat',
  })

  const messageOf = useCallback(
    (error: ApiError) => {
      if (error.errorCode && BUSY_CODES.has(error.errorCode)) return t('busy')
      if (error.status === 0) return t('loadFailed')
      return error.message
    },
    [t],
  )

  const ask = useCallback((q: Question, b: BasicsDraft) => t(`chat.ask.${q}`, { name: firstName(b.fullName) }), [t])

  /** A registration arrived (resume, phone confirmed): fill the answers from it and ask the first unsaved question. */
  const adopt = useCallback(
    (registration: JoinRegistrationResponse) => {
      const b = basicsFrom(registration, cities, defaultCity)
      const c = capacityFrom(registration)
      setReg(registration)
      setBasics(b)
      setServices(registration.serviceIds)
      setDistricts(registration.districts)
      setCapacity(c)
      setPrices(pricesFrom(registration))
      const kept = statusToken.get(code)
      setStatusUrl(kept && registration.hasStatusLink ? statusLink(window.location.origin, kept) : null)
      setErrors({})
      setFormError(null)
      setFixing(false)
      const at = resumeStep(steps, registration)
      if (at === 'done') {
        setView({ kind: 'done' })
        return
      }
      const first = firstQuestionOf(questionsFor(answersOf(b, c, registration.waitlisted), steps), at)
      seq.current += 2
      setMessages([
        { id: seq.current - 1, from: 'bot', text: t('chat.welcomeBack', { name: firstName(b.fullName) }) },
        { id: seq.current, from: 'bot', text: ask(first, b) },
      ])
      setQuestion(first)
      setView({ kind: 'chat' })
    },
    [ask, cities, code, defaultCity, steps, t],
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
      setMessages([])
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
  }, [view.kind])

  // Step 5 opens with a row for the applicant's first services, in the catalog's order (the platform's own order).
  const pricesReady = useRef(false)
  useEffect(() => {
    if (question !== 'prices' || view.kind !== 'chat') {
      pricesReady.current = false
      return
    }
    if (pricesReady.current || !catalog.data || !reg) return
    pricesReady.current = true
    const picked = new Set(reg.serviceIds)
    const ordered = catalog.data.categories.flatMap((c) => c.services.filter((s) => picked.has(s.id)).map((s) => s.id))
    setPrices((drafts) => suggestedPrices(drafts, ordered, maxPrices))
  }, [catalog.data, maxPrices, question, reg, view.kind])

  /** From the introduction: a new conversation, the one already going, or the saved registration. */
  const begin = (lead?: string) => {
    setFormError(null)
    if (messages.length > 0 && !(lead && question === 'fullName' && !token)) {
      setView({ kind: 'chat' })
      return
    }
    const fresh = basics.fullName || basics.phone ? basics : basicsFrom(null, cities, defaultCity)
    const name = lead && textProblem('fullName', lead) === null ? lead.trim() : null
    const b = name ? { ...fresh, fullName: name } : fresh
    const first: Question = name ? 'phone' : 'fullName'
    const lines: Array<[ChatMessage['from'], string]> = [
      ['bot', t('chat.hello')],
      ['bot', ask('fullName', b)],
      ...(name ? ([['me', name], ['bot', ask('phone', b)]] as Array<[ChatMessage['from'], string]>) : []),
    ]
    setBasics(b)
    setMessages(lines.map(([from, text]) => ({ id: ++seq.current, from, text })))
    setQuestion(first)
    setFixing(false)
    setView({ kind: 'chat' })
  }

  /**
   * The server refused: an answer (back to its question, with the server's words), a lost session (open again), a
   * closed registration (show where it stands), or a plain error under the box.
   */
  const handleFailure = async (e: unknown, queue: readonly Question[], b: BasicsDraft): Promise<void> => {
    const fields = fieldErrorsOf(e)
    if (fields) {
      setErrors(fields)
      const refused = refusedQuestion(queue, fields)
      if (refused) {
        say('bot', refused.message || toApiError(e).message, 'error')
        if (refused.question !== question) say('bot', ask(refused.question, b))
        setQuestion(refused.question)
        setFixing(true)
      } else {
        setFormError(Object.values(fields)[0] || toApiError(e).message)
      }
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

  /** Saves one of the server's steps from the drafts given (state may not have caught up with the last answer). */
  const saveStep = async (step: number, b: BasicsDraft, c: CapacityDraft, sending: PriceDraft[]): Promise<JoinRegistrationResponse | null> => {
    let saved: JoinRegistrationResponse
    if (step === 1) {
      const body = {
        code,
        fullName: b.fullName.trim(),
        phone: b.phone,
        type: b.type!,
        companyName: b.type === 'Company' ? b.companyName.trim() || null : null,
        city: basicsCity(b),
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
    } else if (step === 2) {
      saved = await joinApi.saveServices(token!, services)
      // Removing a service dropped its price on the server.
      setPrices(pricesFrom(saved))
    } else if (step === 3) {
      saved = await joinApi.saveDistricts(token!, districts)
    } else if (step === 4) {
      // A city on the waiting list is not asked for districts, but the step itself still has to be saved.
      if (reg?.waitlisted && reg.nextStep === 3) await joinApi.saveDistricts(token!, [])
      saved = await joinApi.saveCapacity(token!, capacityRequest(reg!.type, c))
    } else if (step === 5) {
      saved = await joinApi.savePrices(
        token!,
        sending.map((d) => ({ serviceId: d.serviceId, price: priceNumber(d.price)! })),
      )
      setPrices(pricesFrom(saved))
    } else return null
    setReg(saved)
    return saved
  }

  /** After an answer: save the step when this was its last question, then ask the next one. */
  const proceed = async (q: Question, b: BasicsDraft, c: CapacityDraft, sending: PriceDraft[] = []) => {
    setErrors({})
    setFormError(null)
    let queue = questionsFor(answersOf(b, c, STEP_OF[q] > 1 ? reg?.waitlisted : undefined), steps)
    let next = nextQuestion(queue, q)
    if (fixing || closesStep(queue, q)) {
      setBusy(true)
      try {
        const saved = await saveStep(STEP_OF[q], b, c, sending)
        if (!saved) return
        setFixing(false)
        queue = questionsFor(answersOf(b, c, saved.waitlisted), steps)
        next = queue.find((x) => STEP_OF[x] > STEP_OF[q]) ?? null
        if (STEP_OF[q] === 1 && saved.waitlisted) say('bot', t('basics.waitlist'))
      } catch (e) {
        await handleFailure(e, queue, b)
        return
      } finally {
        setBusy(false)
      }
    }
    if (!next) return
    say('bot', ask(next, b))
    setQuestion(next)
  }

  const submitText = (q: Question, raw: string) => {
    const problem = textProblem(q, raw)
    if (problem) {
      setFormError(t(`chat.problems.${problem}`))
      return
    }
    const value = raw.trim()
    let b = basics
    let c = capacity
    let shown = value
    if (q === 'fullName') b = { ...b, fullName: value }
    else if (q === 'phone') {
      const local = localPhone(value)!
      b = { ...b, phone: local }
      shown = `0${local}`
    } else if (q === 'companyName') b = { ...b, companyName: value }
    else if (q === 'otherCity') b = { ...b, otherCity: value }
    else if (q === 'techniciansCount' || q === 'yearsOfExperience') {
      shown = String(wholeNumber(value))
      c = { ...c, [q]: shown }
    } else if (q === 'workshopAddress' || q === 'employerName') c = { ...c, [q]: value }
    setBasics(b)
    setCapacity(c)
    say('me', shown)
    void proceed(q, b, c)
  }

  const pick = (q: Question, key: string, label: string) => {
    let b = basics
    let c = capacity
    if (q === 'type') b = { ...b, type: key === 'Company' ? 'Company' : 'IndependentTechnician' }
    else if (q === 'city') b = key === OTHER_CITY ? { ...b, useOtherCity: true } : { ...b, city: key, useOtherCity: false, otherCity: '' }
    else if (q === 'residency') c = { ...c, residency: key === 'Saudi' ? 'Saudi' : 'Resident' }
    else c = { ...c, [q as YesNoQuestion]: key === 'yes' }
    setBasics(b)
    setCapacity(c)
    say('me', label)
    void proceed(q, b, c)
  }

  const submitHours = () => {
    const days = [...capacity.workDays].sort().map((d) => t(`capacity.days.${d}`)).join(listSeparator(lang))
    say('me', days && capacity.workFrom && capacity.workTo ? t('chat.answers.hours', { days, from: capacity.workFrom, to: capacity.workTo }) : days || t('chat.file.empty'))
    void proceed('hours', basics, capacity)
  }

  /** Step 5: rows left empty are not sent; none filled (or «تخطّي») saves no prices. */
  const submitPrices = (skip: boolean) => {
    const rows = skip ? [] : keptPrices(prices, reg?.serviceIds ?? services, maxPrices)
    const wrong: FieldErrors = {}
    rows.forEach((d, i) => {
      if (!d.price.trim()) return
      const n = priceNumber(d.price)
      if (n === null || n <= 0 || n > maxPrice) wrong[`prices[${i}].price`] = t('prices.invalid')
    })
    if (Object.keys(wrong).length > 0) {
      setPrices(rows)
      setErrors(wrong)
      return
    }
    const sending = filledPrices(rows)
    say('me', sending.length > 0 ? t('chat.answers.prices', { count: sending.length }) : t('chat.answers.noPrices'))
    void proceed('prices', basics, capacity, sending)
  }

  /** The status token comes back once: keep it on this device beside the resume token. */
  const keepStatus = (registration: JoinRegistrationResponse) => {
    if (!registration.statusToken) return
    statusToken.set(code, registration.statusToken)
    setStatusUrl(statusLink(window.location.origin, registration.statusToken))
  }

  const queueNow = questionsFor(answersOf(basics, capacity, reg?.waitlisted), steps)

  const newStatusLink = async (): Promise<string | null> => {
    try {
      const saved = await joinApi.statusLink(token!)
      keepStatus(saved)
      setReg(saved)
      return null
    } catch (e) {
      if (needsReopen(e)) {
        await handleFailure(e, queueNow, basics)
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
      await handleFailure(e, queueNow, basics)
    } finally {
      setBusy(false)
    }
  }

  const upload = async (type: ProviderJoinDocumentType, file: File, documentNumber: string | null) => {
    try {
      setReg(await joinApi.uploadDocument(token!, type, file, documentNumber))
    } catch (e) {
      if (needsReopen(e)) {
        await handleFailure(e, queueNow, basics)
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
        await handleFailure(e, queueNow, basics)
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

  const maxBytes = config.data?.maxFileBytes ?? 5 * 1024 * 1024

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
      return <Landing onStart={begin} resume={token !== null} categories={catalog.data?.categories ?? []} />
    case 'done':
      return reg ? (
        <DoneScreen
          registration={reg}
          onUploadMissing={() => setView({ kind: 'papers' })}
          statusUrl={statusUrl}
          onNewStatusLink={newStatusLink}
          invited={code !== null}
        />
      ) : (
        <LoadingScreen />
      )
    case 'papers':
      return reg ? (
        <JoinScreen footer={<StepFooter onNext={() => setView({ kind: 'done' })} nextLabel={t('papers.backToDone')} error={formError} />}>
          <div className="space-y-4">
            <h1 className="text-xl font-bold leading-snug">{t('steps.6')}</h1>
            <StepPapers registration={reg} maxBytes={maxBytes} onUpload={upload} onRemove={removePaper} />
          </div>
        </JoinScreen>
      ) : (
        <LoadingScreen />
      )
  }

  // ── The conversation ──────────────────────────────────────────────────────

  const at = queueNow.includes(question) ? question : queueNow[0]
  const reached = (q: Question) => queueNow.indexOf(q) >= 0 && queueNow.indexOf(q) < queueNow.indexOf(at)
  const yesNo: ChatChoice[] = [
    { key: 'yes', label: t('capacity.yes') },
    { key: 'no', label: t('capacity.no') },
  ]

  let composer: Composer
  if (kindOf(at) === 'text') {
    const value =
      at === 'fullName'
        ? basics.fullName
        : at === 'phone'
          ? basics.phone
          : at === 'companyName'
            ? basics.companyName
            : at === 'otherCity'
              ? basics.otherCity
              : at === 'techniciansCount' || at === 'yearsOfExperience' || at === 'workshopAddress' || at === 'employerName'
                ? capacity[at]
                : ''
    composer = {
      kind: 'text',
      label: t(`chat.label.${at}`, { defaultValue: '' }),
      value,
      onSubmit: (v) => submitText(at, v),
      numeric: at === 'techniciansCount' || at === 'yearsOfExperience',
      phone: at === 'phone',
      maxLength: at === 'phone' ? 16 : at === 'techniciansCount' ? 3 : at === 'yearsOfExperience' ? 2 : 150,
      placeholder: at === 'phone' ? '5XXXXXXXX' : undefined,
    }
  } else if (kindOf(at) === 'choice') {
    const choices: ChatChoice[] =
      at === 'type'
        ? [
            { key: 'IndependentTechnician', label: t('basics.individual'), hint: t('basics.individualHint'), icon: Wrench },
            { key: 'Company', label: t('basics.company'), hint: t('basics.companyHint'), icon: Building2 },
          ]
        : at === 'city'
          ? [...(cities.length ? cities : [defaultCity]).map((c) => ({ key: c, label: cityLabel(c) })), { key: OTHER_CITY, label: t('chat.cityOther') }]
          : at === 'residency'
            ? (['Saudi', 'Resident'] as const).map((r) => ({ key: r, label: enumLabel('ProviderJoinResidency', r, lang) }))
            : yesNo
    composer = {
      kind: 'choice',
      label: ask(at, basics),
      choices,
      dense: choices.length > 4,
      onPick: (key) => pick(at, key, choices.find((c) => c.key === key)?.label ?? key),
    }
  } else if (at === 'services') {
    composer = {
      kind: 'panel',
      tall: true,
      body: catalog.data ? (
        <StepServices categories={catalog.data.categories} selected={services} onChange={setServices} error={errors.serviceIds} />
      ) : (
        <ListState failed={catalog.isError} message={t('services.loadFailed')} onRetry={() => void catalog.refetch()} />
      ),
      nextLabel: t('chat.next'),
      onNext: () => {
        const { names, more } = specialtyNames(catalog.data?.categories ?? [], services, 3, lang)
        say('me', names ? t(more > 0 ? 'services.answerMore' : 'services.answer', { names, more, count: services.length }) : t('services.none'))
        void proceed('services', basics, capacity)
      },
    }
  } else if (at === 'districts') {
    composer = {
      kind: 'panel',
      body: districtList.data ? (
        <StepDistricts districts={districtList.data.districts} selected={districts} onChange={setDistricts} waitlisted={reg?.waitlisted ?? false} error={errors.districts} />
      ) : (
        <ListState failed={districtList.isError} message={t('districts.loadFailed')} onRetry={() => void districtList.refetch()} />
      ),
      nextLabel: t('chat.next'),
      onNext: () => {
        say('me', districts.length > 0 ? t('districts.selected', { count: districts.length }) : t('districts.none'))
        void proceed('districts', basics, capacity)
      },
    }
  } else if (at === 'hours') {
    composer = {
      kind: 'panel',
      body: <WorkHours draft={capacity} onChange={setCapacity} errors={errors} />,
      nextLabel: t('chat.next'),
      onNext: submitHours,
    }
  } else if (at === 'prices') {
    composer = {
      kind: 'panel',
      body:
        catalog.data && reg ? (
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
        ),
      nextLabel: t('chat.next'),
      onNext: () => submitPrices(false),
      altLabel: t('prices.skip'),
      onAlt: () => submitPrices(true),
    }
  } else {
    composer = {
      kind: 'panel',
      body: reg ? <StepPapers registration={reg} maxBytes={maxBytes} onUpload={upload} onRemove={removePaper} /> : <ListState failed={false} message="" onRetry={() => undefined} />,
      nextLabel: t('papers.finish'),
      onNext: () => {
        say('me', t('chat.answers.papers', { count: reg?.documents.length ?? 0 }))
        void finish(false)
      },
      altLabel: t('papers.later'),
      onAlt: () => {
        say('me', t('chat.answers.papersLater'))
        void finish(true)
      },
      note: reg && !reg.documentsComplete ? t('papers.missingNote') : undefined,
    }
  }

  const company = basics.type === 'Company'
  const capacityAnswer = company ? capacity.techniciansCount : capacity.yearsOfExperience
  const hoursDays = [...capacity.workDays].sort().map((d) => t(`capacity.days.${d}`)).join(listSeparator(lang))
  const row = (label: string, q: Question, value: string, ltr?: boolean): FileRow => ({ label: t(`chat.file.rows.${label}`), value: reached(q) && value ? value : null, ltr })
  const file: FileRow[] = [
    row('name', 'fullName', basics.fullName),
    row('phone', 'phone', basics.phone ? `0${basics.phone}` : '', true),
    row('type', 'type', company ? [t('basics.company'), basics.companyName].filter(Boolean).join(' · ') : t('basics.individual')),
    row('city', basics.useOtherCity ? 'otherCity' : 'city', basics.useOtherCity ? basicsCity(basics) : cityLabel(basicsCity(basics))),
    row('services', 'services', t('services.selected', { count: services.length })),
    ...(queueNow.includes('districts') ? [row('districts', 'districts', t('districts.selected', { count: districts.length }))] : []),
    row(
      'capacity',
      company ? 'techniciansCount' : 'yearsOfExperience',
      capacityAnswer ? t(company ? 'chat.answers.technicians' : 'chat.answers.years', { count: Number(capacityAnswer) }) : '',
    ),
    row('hours', 'hours', hoursDays && capacity.workFrom ? t('chat.answers.hours', { days: hoursDays, from: capacity.workFrom, to: capacity.workTo }) : ''),
    row('prices', 'prices', reg && reg.prices.length > 0 ? t('chat.answers.prices', { count: reg.prices.length }) : t('chat.answers.noPrices')),
    { label: t('chat.file.rows.papers'), value: reg && reg.documents.length > 0 ? t('chat.answers.papers', { count: reg.documents.length }) : null },
  ]

  const back = previousQuestion(queueNow, at)
  const goBack = back
    ? () => {
        setErrors({})
        setFormError(null)
        setFixing(false)
        say('bot', `${t('chat.edit')} ${ask(back, basics)}`)
        setQuestion(back)
      }
    : undefined

  return (
    <Chat
      messages={messages}
      question={at}
      position={questionPosition(queueNow, at)}
      composer={composer}
      busy={busy}
      error={formError}
      onBack={goBack}
      onHome={() => setView({ kind: 'landing' })}
      file={file}
      number={reg?.number ?? null}
    />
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
