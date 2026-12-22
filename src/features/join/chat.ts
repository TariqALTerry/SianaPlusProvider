import type { ProviderJoinResidency, ProviderType } from '@/api/types'
import { wholeNumber, type PriceDraft } from './logic'

/**
 * The join form asked as a conversation: one short question at a time, in the order of the server's six steps
 * (PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT §4). A step is saved when its last question is answered; the server stays
 * the judge of every answer.
 */

export type Question =
  | 'fullName'
  | 'phone'
  | 'type'
  | 'companyName'
  | 'city'
  | 'otherCity'
  | 'services'
  | 'districts'
  | 'techniciansCount'
  | 'hasWorkshop'
  | 'workshopAddress'
  | 'hasTransportVehicle'
  | 'yearsOfExperience'
  | 'hasTools'
  | 'hasCar'
  | 'residency'
  | 'worksWithCompany'
  | 'employerName'
  | 'hours'
  | 'prices'
  | 'papers'

export type QuestionKind = 'text' | 'choice' | 'panel'

/** The step each question belongs to (the server's step numbers). */
export const STEP_OF: Record<Question, number> = {
  fullName: 1,
  phone: 1,
  type: 1,
  companyName: 1,
  city: 1,
  otherCity: 1,
  services: 2,
  districts: 3,
  techniciansCount: 4,
  hasWorkshop: 4,
  workshopAddress: 4,
  hasTransportVehicle: 4,
  yearsOfExperience: 4,
  hasTools: 4,
  hasCar: 4,
  residency: 4,
  worksWithCompany: 4,
  employerName: 4,
  hours: 4,
  prices: 5,
  papers: 6,
}

const KIND: Record<Question, QuestionKind> = {
  fullName: 'text',
  phone: 'text',
  type: 'choice',
  companyName: 'text',
  city: 'choice',
  otherCity: 'text',
  services: 'panel',
  districts: 'panel',
  techniciansCount: 'text',
  hasWorkshop: 'choice',
  workshopAddress: 'text',
  hasTransportVehicle: 'choice',
  yearsOfExperience: 'text',
  hasTools: 'choice',
  hasCar: 'choice',
  residency: 'choice',
  worksWithCompany: 'choice',
  employerName: 'text',
  hours: 'panel',
  prices: 'panel',
  papers: 'panel',
}

export const kindOf = (question: Question): QuestionKind => KIND[question]

/** The answers that decide which questions come next. */
export interface Answers {
  type: ProviderType | null
  /** «مدينة ثانية» was picked: its name is typed. */
  useOtherCity: boolean
  /** The city is outside the pilot (the waiting list): it is not asked for districts. */
  waitlisted: boolean
  hasWorkshop: boolean | null
  residency: ProviderJoinResidency | null
  worksWithCompany: boolean | null
}

/** The questions for these answers, in order, within the steps the server lists. */
export function questionsFor(answers: Answers, steps: readonly number[]): Question[] {
  const company = answers.type === 'Company'
  const list: Array<Question | false> = [
    'fullName',
    'phone',
    'type',
    company && 'companyName',
    'city',
    answers.useOtherCity && 'otherCity',
    'services',
    !answers.waitlisted && 'districts',
    ...(company
      ? (['techniciansCount', 'hasWorkshop', answers.hasWorkshop === true && 'workshopAddress', 'hasTransportVehicle'] as const)
      : ([
          'yearsOfExperience',
          'hasTools',
          'hasCar',
          'residency',
          answers.residency === 'Resident' && 'worksWithCompany',
          answers.residency === 'Resident' && answers.worksWithCompany === true && 'employerName',
        ] as const)),
    'hours',
    'prices',
    'papers',
  ]
  return list.filter((q): q is Question => q !== false && steps.includes(STEP_OF[q]))
}

/** The question after this one; null after the last. */
export function nextQuestion(queue: readonly Question[], at: Question): Question | null {
  const i = queue.indexOf(at)
  return i >= 0 && i + 1 < queue.length ? queue[i + 1] : null
}

/** The question before this one; null at the first. */
export function previousQuestion(queue: readonly Question[], at: Question): Question | null {
  const i = queue.indexOf(at)
  return i > 0 ? queue[i - 1] : null
}

/** Answering this question closes its step: the next question belongs to another step (or there is none). */
export function closesStep(queue: readonly Question[], at: Question): boolean {
  const next = nextQuestion(queue, at)
  return next === null || STEP_OF[next] !== STEP_OF[at]
}

/** Where a saved registration continues: the first question of the step the server names. */
export function firstQuestionOf(queue: readonly Question[], step: number): Question {
  return queue.find((q) => STEP_OF[q] >= step) ?? queue[queue.length - 1]
}

/** "X من N" for the bar: the question's position, 1-based. */
export function questionPosition(queue: readonly Question[], at: Question): { index: number; total: number } {
  const i = queue.indexOf(at)
  return { index: i < 0 ? 1 : i + 1, total: queue.length }
}

/** The server's field names → the question that asks for them (to go back to it when the server refuses an answer). */
const FIELD_QUESTION: Record<string, Question> = {
  fullName: 'fullName',
  phone: 'phone',
  type: 'type',
  companyName: 'companyName',
  city: 'city',
  serviceIds: 'services',
  districts: 'districts',
  techniciansCount: 'techniciansCount',
  hasWorkshop: 'hasWorkshop',
  workshopAddress: 'workshopAddress',
  hasTransportVehicle: 'hasTransportVehicle',
  yearsOfExperience: 'yearsOfExperience',
  hasTools: 'hasTools',
  hasCar: 'hasCar',
  residency: 'residency',
  worksWithCompany: 'worksWithCompany',
  employerName: 'employerName',
  workDays: 'hours',
  workHours: 'hours',
  prices: 'prices',
}

/** The first refused field that has a question in the queue, with the server's message. */
export function refusedQuestion(queue: readonly Question[], errors: Record<string, string>): { question: Question; message: string } | null {
  let found: { question: Question; message: string; at: number } | null = null
  for (const [field, message] of Object.entries(errors)) {
    const question = field.startsWith('prices') ? 'prices' : field === 'city' && queue.includes('otherCity') ? 'otherCity' : FIELD_QUESTION[field]
    const at = question ? queue.indexOf(question) : -1
    if (at >= 0 && (found === null || at < found.at)) found = { question, message, at }
  }
  return found && { question: found.question, message: found.message }
}

// ── Answers typed in the box ─────────────────────────────────────────────────

/** `0512345678`, `966512345678`, `+966 51 234 5678`, `٥١٢٣٤٥٦٧٨` → `512345678`; anything else → null. */
export function localPhone(text: string): string | null {
  const digits = text.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660)).replace(/\D/g, '')
  const local = digits.replace(/^(00966|966|0)/, '')
  return /^5\d{8}$/.test(local) ? local : null
}

export type TextProblem = 'empty' | 'short' | 'phone' | 'number' | 'count' | null

/** A first look at a typed answer, with the server's own rules; the server decides. */
export function textProblem(question: Question, value: string): TextProblem {
  const v = value.trim()
  if (!v) return 'empty'
  if (question === 'fullName' && v.length < 3) return 'short'
  if (question === 'phone' && localPhone(v) === null) return 'phone'
  if (question === 'yearsOfExperience') {
    const n = wholeNumber(v)
    return n === null || n > 60 ? 'number' : null
  }
  if (question === 'techniciansCount') {
    const n = wholeNumber(v)
    return n === null || n < 1 || n > 500 ? 'count' : null
  }
  return null
}

// ── Step 5 ───────────────────────────────────────────────────────────────────

/**
 * The prices to start step 5 with: what was typed before, else an empty row for the first services picked, in the
 * catalog's order (the order the platform lists them in), up to the server's limit.
 */
export function suggestedPrices(drafts: PriceDraft[], orderedServiceIds: readonly string[], max: number): PriceDraft[] {
  const offered = new Set(orderedServiceIds)
  const kept = drafts.filter((d) => offered.has(d.serviceId)).slice(0, max)
  if (kept.length > 0) return kept
  return orderedServiceIds.slice(0, max).map((serviceId) => ({ serviceId, price: '' }))
}

/** Rows left empty are simply not sent: a provider prices what they know. */
export function filledPrices(drafts: PriceDraft[]): PriceDraft[] {
  return drafts.filter((d) => d.price.trim() !== '')
}
