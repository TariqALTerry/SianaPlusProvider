import { describe, expect, it } from 'vitest'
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
} from './chat'

const STEPS = [1, 2, 3, 4, 5, 6]
const NEW: Answers = { type: null, useOtherCity: false, waitlisted: false, hasWorkshop: null, residency: null, worksWithCompany: null }
const technician: Answers = { ...NEW, type: 'IndependentTechnician' }
const company: Answers = { ...NEW, type: 'Company' }

describe('join conversation: the questions', () => {
  it('asks an independent technician in the order of the six steps', () => {
    expect(questionsFor(technician, STEPS)).toEqual([
      'fullName',
      'phone',
      'type',
      'city',
      'services',
      'districts',
      'yearsOfExperience',
      'hasTools',
      'hasCar',
      'residency',
      'hours',
      'prices',
      'papers',
    ])
  })

  it('asks a resident about the company they work with, only when they do', () => {
    const resident = questionsFor({ ...technician, residency: 'Resident' }, STEPS)
    expect(resident).toContain('worksWithCompany')
    expect(resident).not.toContain('employerName')
    expect(questionsFor({ ...technician, residency: 'Resident', worksWithCompany: true }, STEPS)).toContain('employerName')
    expect(questionsFor({ ...technician, residency: 'Saudi', worksWithCompany: true }, STEPS)).not.toContain('worksWithCompany')
  })

  it('asks a company its own questions, and the workshop address only with a workshop', () => {
    const q = questionsFor(company, STEPS)
    expect(q.slice(0, 5)).toEqual(['fullName', 'phone', 'type', 'companyName', 'city'])
    expect(q).toEqual(expect.arrayContaining(['techniciansCount', 'hasWorkshop', 'hasTransportVehicle']))
    expect(q).not.toContain('workshopAddress')
    expect(q).not.toContain('yearsOfExperience')
    expect(questionsFor({ ...company, hasWorkshop: true }, STEPS)).toContain('workshopAddress')
  })

  it('asks for the name of another city, and skips districts on the waiting list', () => {
    const q = questionsFor({ ...technician, useOtherCity: true, waitlisted: true }, STEPS)
    expect(q).toContain('otherCity')
    expect(q).not.toContain('districts')
    // "الرياض" typed as another city is still the pilot.
    expect(questionsFor({ ...technician, useOtherCity: true }, STEPS)).toContain('districts')
  })

  it('leaves out the questions of a step the server does not list', () => {
    const q = questionsFor(technician, [1, 2, 3, 4, 6])
    expect(q).not.toContain('prices')
    expect(q[q.length - 1]).toBe('papers')
  })

  it('gives every question a step and a kind', () => {
    for (const q of [...questionsFor(company, STEPS), ...questionsFor({ ...technician, residency: 'Resident', worksWithCompany: true }, STEPS)]) {
      expect(STEP_OF[q]).toBeGreaterThan(0)
      expect(['text', 'choice', 'panel']).toContain(kindOf(q))
    }
  })
})

describe('join conversation: moving', () => {
  const queue = questionsFor(technician, STEPS)

  it('walks forward and back', () => {
    expect(nextQuestion(queue, 'fullName')).toBe('phone')
    expect(nextQuestion(queue, 'papers')).toBeNull()
    expect(previousQuestion(queue, 'phone')).toBe('fullName')
    expect(previousQuestion(queue, 'fullName')).toBeNull()
    expect(questionPosition(queue, 'fullName')).toEqual({ index: 1, total: 13 })
    expect(questionPosition(queue, 'papers')).toEqual({ index: 13, total: 13 })
  })

  it('saves a step on its last question only', () => {
    expect(closesStep(queue, 'phone')).toBe(false)
    expect(closesStep(queue, 'city')).toBe(true)
    expect(closesStep(queue, 'services')).toBe(true)
    expect(closesStep(queue, 'residency')).toBe(false)
    expect(closesStep(queue, 'hours')).toBe(true)
    expect(closesStep(queue, 'papers')).toBe(true)
    // With another city, the city's name closes step 1 instead.
    const other = questionsFor({ ...technician, useOtherCity: true }, STEPS)
    expect(closesStep(other, 'city')).toBe(false)
    expect(closesStep(other, 'otherCity')).toBe(true)
  })

  it('continues a saved registration at the first question of its next step', () => {
    expect(firstQuestionOf(queue, 1)).toBe('fullName')
    expect(firstQuestionOf(queue, 2)).toBe('services')
    expect(firstQuestionOf(queue, 4)).toBe('yearsOfExperience')
    expect(firstQuestionOf(queue, 6)).toBe('papers')
    // The waiting list has no districts question: step 3 opens on the capacity questions.
    expect(firstQuestionOf(questionsFor({ ...company, waitlisted: true }, STEPS), 3)).toBe('techniciansCount')
  })

  it('goes back to the question the server refused', () => {
    expect(refusedQuestion(queue, { phone: 'رقم غير صحيح' })).toEqual({ question: 'phone', message: 'رقم غير صحيح' })
    expect(refusedQuestion(queue, { workHours: 'x', workDays: 'y' })?.question).toBe('hours')
    expect(refusedQuestion(queue, { 'prices[1].price': 'x' })?.question).toBe('prices')
    // The earliest question wins when several fields are refused.
    expect(refusedQuestion(queue, { city: 'c', fullName: 'n' })?.question).toBe('fullName')
    // A refused city that was typed goes back to its name.
    expect(refusedQuestion(questionsFor({ ...technician, useOtherCity: true }, STEPS), { city: 'c' })?.question).toBe('otherCity')
    // A field nobody was asked about, or one of the other type: no question.
    expect(refusedQuestion(queue, { techniciansCount: 'x' })).toBeNull()
    expect(refusedQuestion(queue, { unknown: 'x' })).toBeNull()
  })
})

describe('join conversation: typed answers', () => {
  it('reads a Saudi mobile however it is typed', () => {
    for (const typed of ['512345678', '0512345678', '966512345678', '+966 51 234 5678', '00966512345678', '٠٥١٢٣٤٥٦٧٨']) {
      expect(localPhone(typed)).toBe('512345678')
    }
    for (const typed of ['', '12345', '412345678', '51234567', '5123456789', 'abc']) expect(localPhone(typed)).toBeNull()
  })

  it('catches the obvious before sending', () => {
    expect(textProblem('fullName', '  ')).toBe('empty')
    expect(textProblem('fullName', 'مح')).toBe('short')
    expect(textProblem('fullName', 'محمد العتيبي')).toBeNull()
    expect(textProblem('phone', '123')).toBe('phone')
    expect(textProblem('phone', '0512345678')).toBeNull()
    expect(textProblem('yearsOfExperience', 'كثير')).toBe('number')
    expect(textProblem('yearsOfExperience', '61')).toBe('number')
    expect(textProblem('yearsOfExperience', '0')).toBeNull()
    expect(textProblem('yearsOfExperience', '١٢')).toBeNull()
    expect(textProblem('techniciansCount', '0')).toBe('count')
    expect(textProblem('techniciansCount', '501')).toBe('count')
    expect(textProblem('techniciansCount', '12')).toBeNull()
    expect(textProblem('companyName', 'ورشة')).toBeNull()
  })
})

describe('join conversation: usual prices (step 5)', () => {
  it('starts with a row for the first services picked, in the catalog order, up to the limit', () => {
    expect(suggestedPrices([], ['a', 'b', 'c', 'd'], 3)).toEqual([
      { serviceId: 'a', price: '' },
      { serviceId: 'b', price: '' },
      { serviceId: 'c', price: '' },
    ])
    expect(suggestedPrices([], ['a'], 3)).toEqual([{ serviceId: 'a', price: '' }])
    expect(suggestedPrices([], [], 3)).toEqual([])
  })

  it('keeps the prices typed before, without a removed service', () => {
    const typed = [
      { serviceId: 'd', price: '150' },
      { serviceId: 'x', price: '90' },
    ]
    expect(suggestedPrices(typed, ['a', 'b', 'c', 'd'], 3)).toEqual([{ serviceId: 'd', price: '150' }])
  })

  it('sends only the rows that have a price', () => {
    expect(
      filledPrices([
        { serviceId: 'a', price: '150' },
        { serviceId: 'b', price: '  ' },
        { serviceId: 'c', price: '' },
      ]),
    ).toEqual([{ serviceId: 'a', price: '150' }])
  })
})
