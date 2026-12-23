import { isApiError } from '@/api/http'
import type {
  JoinCapacityRequest,
  JoinCategoryOption,
  JoinRegistrationResponse,
  JoinServiceOption,
  ProviderJoinDocumentType,
  ProviderJoinResidency,
  ProviderType,
} from '@/api/types'
import { readItem, removeItem, writeItem } from '@/lib/storage'

/**
 * Pure rules of the join page «انضم لصيانة بلس» (PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT). The server is the judge;
 * these only shape the screens and catch the obvious before a request.
 */

// ── The device's resume token ────────────────────────────────────────────────

/** `?code=pilot-07 ` → `PILOT-07`; no code → null. */
export function normalizeCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').trim().toUpperCase()
  return code.length > 0 && code.length <= 40 ? code : null
}

/** One key per invite code, never the platform's own session keys. */
export function tokenKey(code: string | null): string {
  return `siana-join:${code ?? 'open'}`
}

/** Under the platform's storage prefix, apart from the sign-in session (which this page never reads or writes). */
export const joinToken = {
  get: (code: string | null): string | null => {
    const value = readItem<unknown>(tokenKey(code), null)
    return typeof value === 'string' && value.length > 0 ? value : null
  },
  set: (code: string | null, token: string) => writeItem(tokenKey(code), token),
  clear: (code: string | null) => removeItem(tokenKey(code)),
}

// ── The status page's link (note 101) ───────────────────────────────────────

/** The status token is returned once (on finishing); the device keeps it beside the resume token. */
export function statusKey(code: string | null): string {
  return `siana-join-status:${code ?? 'open'}`
}

export const statusToken = {
  get: (code: string | null): string | null => {
    const value = readItem<unknown>(statusKey(code), null)
    return typeof value === 'string' && value.length > 0 ? value : null
  },
  set: (code: string | null, token: string) => writeItem(statusKey(code), token),
  clear: (code: string | null) => removeItem(statusKey(code)),
}

/** The token rides after `#`, so it never reaches a server log or a referrer. */
export function statusLink(origin: string, token: string): string {
  return `${origin}/join/status#${token}`
}

/** `#abc` → `abc`; anything that cannot be a token → null. */
export function tokenFromHash(hash: string): string | null {
  const token = hash.replace(/^#/, '').trim()
  return /^[A-Za-z0-9_-]{20,100}$/.test(token) ? token : null
}

export type StageState = 'done' | 'current' | 'upcoming'

// ── Steps ────────────────────────────────────────────────────────────────────

/** Step numbers are fixed in the data (5 = usual prices, 6 = papers); the bar shows the position in `steps`. */
export function stepPosition(steps: readonly number[], step: number): { index: number; total: number } {
  const i = steps.indexOf(step)
  return { index: i < 0 ? 1 : i + 1, total: steps.length }
}

export function nextStepAfter(steps: readonly number[], step: number): number | null {
  const i = steps.indexOf(step)
  return i >= 0 && i + 1 < steps.length ? steps[i + 1] : null
}

export function previousStepBefore(steps: readonly number[], step: number): number | null {
  const i = steps.indexOf(step)
  return i > 0 ? steps[i - 1] : null
}

/** Where a registration opens: the first step it has not saved (the server's `nextStep`), within the known steps. */
export function resumeStep(steps: readonly number[], registration: Pick<JoinRegistrationResponse, 'nextStep' | 'completed'>): number | 'done' {
  if (registration.completed || registration.nextStep === 0) return 'done'
  return steps.includes(registration.nextStep) ? registration.nextStep : steps[0]
}

// ── Errors beside the field ──────────────────────────────────────────────────

export type FieldErrors = Record<string, string>

/** `JoinFieldsInvalid` → `{ field: message }` (`data.errors[]`); any other error → null. */
export function fieldErrorsOf(error: unknown): FieldErrors | null {
  if (!isApiError(error) || error.errorCode !== 'JoinFieldsInvalid') return null
  const errors = (error.details as { errors?: Array<{ field?: string; message?: string }> } | undefined)?.errors
  if (!Array.isArray(errors)) return null
  const out: FieldErrors = {}
  for (const e of errors) if (e?.field && !out[e.field]) out[e.field] = e.message ?? ''
  return out
}

/** The token is gone (opened on another device) or the code was taken meanwhile: open the page again. */
export function needsReopen(error: unknown): boolean {
  return isApiError(error) && (error.errorCode === 'JoinSessionInvalid' || error.errorCode === 'JoinCodeUsed')
}

// ── Step 1 ───────────────────────────────────────────────────────────────────

export const PILOT_CITY = 'الرياض'

export function isPilotCity(city: string): boolean {
  const c = city.trim()
  return c === PILOT_CITY || c.toLowerCase() === 'riyadh'
}

export interface BasicsDraft {
  fullName: string
  /** The 9 local digits. */
  phone: string
  type: ProviderType | null
  companyName: string
  /** One of `config.cities`, or '' when another city is typed. */
  city: string
  otherCity: string
  useOtherCity: boolean
}

export function basicsCity(draft: BasicsDraft): string {
  return (draft.useOtherCity ? draft.otherCity : draft.city).trim()
}

// ── Step 4 ───────────────────────────────────────────────────────────────────

/** `DayOfWeek` numbers in the Saudi week order (Sunday = 0 first). */
export const WEEK_DAYS = [0, 1, 2, 3, 4, 5, 6] as const

/** `"08:00"` / `"8:00:00"` → `"08:00"`; anything else → ''. */
export function timeInput(value: string | null | undefined): string {
  const m = /^(\d{1,2}):(\d{2})/.exec(value ?? '')
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : ''
}

/** `"12"` → 12; empty or not a whole number → null (the server says what is wrong). */
export function wholeNumber(value: string): number | null {
  const digits = value.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660)).trim()
  return /^\d{1,4}$/.test(digits) ? Number(digits) : null
}

export interface TechnicianDraft {
  name: string
  phone: string
  specialty: string
}

export interface CapacityDraft {
  techniciansCount: string
  hasWorkshop: boolean | null
  workshopAddress: string
  hasTransportVehicle: boolean | null
  /** Not asked in the conversation; rows saved before are sent back as they are. */
  technicians: TechnicianDraft[]
  yearsOfExperience: string
  hasTools: boolean | null
  hasCar: boolean | null
  residency: ProviderJoinResidency | null
  worksWithCompany: boolean | null
  employerName: string
  workDays: number[]
  workFrom: string
  workTo: string
}

export const EMPTY_CAPACITY: CapacityDraft = {
  techniciansCount: '',
  hasWorkshop: null,
  workshopAddress: '',
  hasTransportVehicle: null,
  technicians: [],
  yearsOfExperience: '',
  hasTools: null,
  hasCar: null,
  residency: null,
  worksWithCompany: null,
  employerName: '',
  workDays: [],
  workFrom: '',
  workTo: '',
}

const blankToNull = (s: string) => (s.trim() ? s.trim() : null)

/** The draft → the request for the registered type; the other type's answers are not sent. */
export function capacityRequest(type: ProviderType, d: CapacityDraft): JoinCapacityRequest {
  const both = { workDays: [...d.workDays].sort(), workFrom: d.workFrom || null, workTo: d.workTo || null }
  if (type === 'Company') {
    return {
      ...both,
      techniciansCount: wholeNumber(d.techniciansCount),
      hasWorkshop: d.hasWorkshop,
      workshopAddress: d.hasWorkshop ? blankToNull(d.workshopAddress) : null,
      hasTransportVehicle: d.hasTransportVehicle,
      technicians: d.technicians
        .filter((r) => r.name.trim() || r.phone.trim() || r.specialty.trim())
        .map((r) => ({ name: r.name.trim(), phone: blankToNull(r.phone), specialty: blankToNull(r.specialty) })),
    }
  }
  return {
    ...both,
    technicians: [],
    yearsOfExperience: wholeNumber(d.yearsOfExperience),
    hasTools: d.hasTools,
    hasCar: d.hasCar,
    residency: d.residency,
    worksWithCompany: d.residency === 'Resident' ? d.worksWithCompany : null,
    employerName: d.residency === 'Resident' && d.worksWithCompany ? blankToNull(d.employerName) : null,
  }
}

// ── Step 2 ───────────────────────────────────────────────────────────────────

/** A specialty: the services of one catalog section that share a subcategory («التكييف والتبريد»). */
export interface Specialty {
  key: string
  categoryId: string
  /** The Arabic name: what the services are grouped by. */
  name: string
  /** The English name, empty when the catalog has none. */
  nameEn: string
  services: JoinServiceOption[]
}

/** The two languages the page is written in. */
export type PageLanguage = 'ar' | 'en'

/** An `…Ar` / `…En` pair in the page's language, falling back to the other when one is empty. */
export function localName(lang: PageLanguage, ar: string | null | undefined, en: string | null | undefined): string {
  const first = lang === 'en' ? en : ar
  const second = lang === 'en' ? ar : en
  return first?.trim() || second?.trim() || ''
}

/** The separator of a list written inline: «أ، ب» or "a, b". */
export function listSeparator(lang: PageLanguage): string {
  return lang === 'en' ? ', ' : '، '
}

/**
 * The catalog names its sections for customers («أجهزة خربت»); the join page says them the way a provider would.
 * Keyed by the catalog's own name, so a section the catalog adds or renames simply keeps its name.
 */
const SECTION_NAMES: Record<string, string> = {
  'أجهزة خربت': 'أجهزة عطلانة',
  'شغل بيت': 'صيانة منزلية',
}

export function sectionName(category: Pick<JoinCategoryOption, 'nameAr'> & { nameEn?: string | null }, lang: PageLanguage = 'ar'): string {
  const name = category.nameAr.trim()
  return localName(lang, SECTION_NAMES[name] ?? name, category.nameEn)
}

/** The catalog as specialties, in the catalog's own order. */
export function specialtiesOf(categories: readonly JoinCategoryOption[]): Specialty[] {
  const out: Specialty[] = []
  for (const category of categories) {
    const byName = new Map<string, Specialty>()
    for (const service of category.services) {
      let specialty = byName.get(service.subcategoryNameAr)
      if (!specialty) {
        specialty = {
          key: `${category.id}:${service.subcategoryNameAr}`,
          categoryId: category.id,
          name: service.subcategoryNameAr,
          // A server older than 2026-12-23 does not send it.
          nameEn: service.subcategoryNameEn ?? '',
          services: [],
        }
        byName.set(service.subcategoryNameAr, specialty)
        out.push(specialty)
      }
      specialty.services.push(service)
    }
  }
  return out
}

/** How many of a specialty's services are chosen. */
export function chosenIn(specialty: Specialty, chosen: ReadonlySet<string>): number {
  return specialty.services.filter((s) => chosen.has(s.id)).length
}

/** One tap on a specialty: takes all of its services, or drops whatever was chosen of them. */
export function toggleSpecialty(selected: readonly string[], specialty: Specialty): string[] {
  const ids = new Set(specialty.services.map((s) => s.id))
  const rest = selected.filter((id) => !ids.has(id))
  return rest.length < selected.length ? rest : [...selected, ...ids]
}

/** The specialties an answer names, and how many more it leaves out ("التكييف والتبريد، السباكة" + 2). */
export function specialtyNames(
  categories: readonly JoinCategoryOption[],
  selected: readonly string[],
  max = 3,
  lang: PageLanguage = 'ar',
): { names: string; more: number } {
  const chosen = new Set(selected)
  const picked = specialtiesOf(categories).filter((s) => chosenIn(s, chosen) > 0)
  const names = picked.slice(0, max).map((s) => localName(lang, s.name, s.nameEn))
  return { names: names.join(listSeparator(lang)), more: Math.max(0, picked.length - max) }
}

// ── Step 5 ───────────────────────────────────────────────────────────────────

export interface PriceDraft {
  serviceId: string
  price: string
}

/** `"150"`, `"١٥٠"`, `"1,500"`, `"99.5"`, `"99٫5"` → a number; empty or not a number → null (the server checks the range). */
export function priceNumber(text: string): number | null {
  const ascii = text
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[,٬\s]/g, '')
    .replace(/٫/g, '.')
  return /^\d{1,6}(\.\d{1,2})?$/.test(ascii) ? Number(ascii) : null
}

/**
 * The prices that still stand: only services still picked on step 2, at most `max`, in the order chosen (the server
 * drops a removed service's price too).
 */
export function keptPrices(drafts: PriceDraft[], serviceIds: readonly string[], max: number): PriceDraft[] {
  const offered = new Set(serviceIds)
  return drafts.filter((d) => offered.has(d.serviceId)).slice(0, max)
}

/** Field errors before sending (`prices[i].price`), with the same keys the server uses. */
export function priceErrors(drafts: PriceDraft[], maxPrice: number, message: string): FieldErrors {
  const out: FieldErrors = {}
  drafts.forEach((d, i) => {
    const n = priceNumber(d.price)
    if (n === null || n <= 0 || n > maxPrice) out[`prices[${i}].price`] = message
  })
  return out
}

// ── Step 6 ───────────────────────────────────────────────────────────────────

export interface PaperSlot {
  type: ProviderJoinDocumentType
  required: boolean
  /** The commercial registration carries its number. */
  withNumber: boolean
}

export function paperSlots(type: ProviderType): PaperSlot[] {
  return type === 'Company'
    ? [
        { type: 'CommercialRegistration', required: true, withNumber: true },
        { type: 'MunicipalPermit', required: true, withNumber: false },
      ]
    : [
        { type: 'IdentityDocument', required: true, withNumber: false },
        { type: 'FreelanceCertificate', required: false, withNumber: false },
      ]
}

export const PAPER_ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf'
const PAPER_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
const PAPER_EXTENSIONS = /\.(jpe?g|png|webp|pdf)$/i

export type PaperProblem = 'empty' | 'tooLarge' | 'badType' | null

/** A first look before the upload; the server decides from the file's bytes. */
export function paperProblem(file: Pick<File, 'name' | 'size' | 'type'>, maxBytes: number): PaperProblem {
  if (file.size === 0) return 'empty'
  if (file.size > maxBytes) return 'tooLarge'
  if (!PAPER_TYPES.has(file.type) && !PAPER_EXTENSIONS.test(file.name)) return 'badType'
  return null
}

/** A file's size for the screen: under 1 MB in KB (`{ kb: 12 }`), else MB (`{ mb: '1.5' }`). */
export function fileSize(bytes: number): { kb: number } | { mb: string } {
  return bytes < 1024 * 1024 ? { kb: Math.max(1, Math.round(bytes / 1024)) } : { mb: megabytes(bytes) }
}

/** `1_572_864` → `1.5`; the screens say "ميجابايت". */
export function megabytes(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  return mb >= 10 ? String(Math.round(mb)) : String(Math.round(mb * 10) / 10)
}
