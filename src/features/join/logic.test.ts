import { describe, expect, it } from 'vitest'
import { ApiError } from '@/api/http'
import { capacityRequest, EMPTY_CAPACITY } from './components/StepCapacity'
import { foldArabic } from './components/StepDistricts'
import {
  fieldErrorsOf,
  fileSize,
  isPilotCity,
  megabytes,
  needsReopen,
  nextStepAfter,
  normalizeCode,
  paperProblem,
  paperSlots,
  previousStepBefore,
  resumeStep,
  stepPosition,
  timeInput,
  tokenKey,
  wholeNumber,
} from './logic'

const STEPS = [1, 2, 3, 4, 6]

describe('join page: the code and the device token', () => {
  it('reads the code from the link as the server stores it', () => {
    expect(normalizeCode(' pilot-07 ')).toBe('PILOT-07')
    expect(normalizeCode('')).toBeNull()
    expect(normalizeCode(null)).toBeNull()
  })

  it('keeps one token per code, apart from the sign-in session', () => {
    expect(tokenKey('PILOT-07')).toBe('siana-join:PILOT-07')
    expect(tokenKey(null)).toBe('siana-join:open')
  })
})

describe('join page: steps (step 5 reserved)', () => {
  it('shows the position in the list, so 6 reads "5 من 5"', () => {
    expect(stepPosition(STEPS, 1)).toEqual({ index: 1, total: 5 })
    expect(stepPosition(STEPS, 6)).toEqual({ index: 5, total: 5 })
    expect(stepPosition([1, 2, 3, 4, 5, 6], 6)).toEqual({ index: 6, total: 6 })
  })

  it('moves next and back over the missing step 5', () => {
    expect(nextStepAfter(STEPS, 4)).toBe(6)
    expect(nextStepAfter(STEPS, 6)).toBeNull()
    expect(previousStepBefore(STEPS, 6)).toBe(4)
    expect(previousStepBefore(STEPS, 1)).toBeNull()
  })

  it('reopens at the first unsaved step, or the end', () => {
    expect(resumeStep(STEPS, { nextStep: 4, completed: false })).toBe(4)
    expect(resumeStep(STEPS, { nextStep: 0, completed: true })).toBe('done')
    expect(resumeStep(STEPS, { nextStep: 9, completed: false })).toBe(1)
  })
})

describe('join page: errors', () => {
  it('puts each field error beside its field', () => {
    const error = new ApiError({
      status: 400,
      errorCode: 'JoinFieldsInvalid',
      message: 'x',
      details: { errors: [{ field: 'phone', code: 'JoinPhoneInvalid', message: 'رقم غير صحيح' }, { field: 'technicians[0].name', code: 'a', message: 'الاسم' }] },
    })
    expect(fieldErrorsOf(error)).toEqual({ phone: 'رقم غير صحيح', 'technicians[0].name': 'الاسم' })
    expect(fieldErrorsOf(new ApiError({ status: 400, errorCode: 'JoinStepsMissing', message: 'x' }))).toBeNull()
  })

  it('opens the page again when the token is gone or the code was taken', () => {
    expect(needsReopen(new ApiError({ status: 404, errorCode: 'JoinSessionInvalid', message: '' }))).toBe(true)
    expect(needsReopen(new ApiError({ status: 400, errorCode: 'JoinCodeUsed', message: '' }))).toBe(true)
    expect(needsReopen(new ApiError({ status: 429, errorCode: 'TooManyRequests', message: '' }))).toBe(false)
  })
})

describe('join page: answers', () => {
  it('only Riyadh is the pilot city', () => {
    expect(isPilotCity('الرياض')).toBe(true)
    expect(isPilotCity(' riyadh ')).toBe(true)
    expect(isPilotCity('جدة')).toBe(false)
  })

  it('reads numbers and times as typed', () => {
    expect(wholeNumber('١٢')).toBe(12)
    expect(wholeNumber('')).toBeNull()
    expect(wholeNumber('3.5')).toBeNull()
    expect(timeInput('8:00:00')).toBe('08:00')
    expect(timeInput(null)).toBe('')
  })

  it('sends only the registered type’s questions', () => {
    const draft = {
      ...EMPTY_CAPACITY,
      techniciansCount: '5',
      hasWorkshop: false,
      workshopAddress: 'لا يرسل',
      hasTransportVehicle: true,
      technicians: [{ name: ' علي ', phone: '', specialty: '' }, { name: '', phone: '', specialty: '' }],
      yearsOfExperience: '7',
      residency: 'Resident' as const,
      worksWithCompany: false,
      employerName: 'لا يرسل',
      workDays: [4, 0, 1],
      workFrom: '08:00',
      workTo: '17:00',
    }
    const company = capacityRequest('Company', draft)
    expect(company).toMatchObject({ techniciansCount: 5, workshopAddress: null, workDays: [0, 1, 4] })
    expect(company.technicians).toEqual([{ name: 'علي', phone: null, specialty: null }])
    expect(company.yearsOfExperience).toBeUndefined()

    const individual = capacityRequest('IndependentTechnician', draft)
    expect(individual).toMatchObject({ yearsOfExperience: 7, residency: 'Resident', worksWithCompany: false, employerName: null, technicians: [] })
    expect(individual.techniciansCount).toBeUndefined()
  })

  it('folds the Arabic letters people type either way when searching districts', () => {
    expect(foldArabic('الْعَلْيَا')).toBe(foldArabic('العليا'))
    expect(foldArabic('أم الحمام')).toBe('ام الحمام')
  })
})

describe('join page: papers', () => {
  it('asks each type for its own papers', () => {
    expect(paperSlots('Company').map((s) => s.type)).toEqual(['CommercialRegistration', 'MunicipalPermit'])
    expect(paperSlots('IndependentTechnician').find((s) => s.type === 'FreelanceCertificate')?.required).toBe(false)
  })

  it('checks size and kind before uploading; the server checks the bytes', () => {
    const max = 5 * 1024 * 1024
    expect(paperProblem({ name: 'a.pdf', size: 100, type: 'application/pdf' }, max)).toBeNull()
    expect(paperProblem({ name: 'IMG.HEIC', size: 100, type: 'image/jpeg' }, max)).toBeNull()
    expect(paperProblem({ name: 'a.pdf', size: max + 1, type: 'application/pdf' }, max)).toBe('tooLarge')
    expect(paperProblem({ name: 'a.gif', size: 10, type: 'image/gif' }, max)).toBe('badType')
    expect(paperProblem({ name: 'a.pdf', size: 0, type: 'application/pdf' }, max)).toBe('empty')
    expect(megabytes(max)).toBe('5')
    expect(megabytes(1_572_864)).toBe('1.5')
    expect(fileSize(80)).toEqual({ kb: 1 })
    expect(fileSize(2 * 1024 * 1024)).toEqual({ mb: '2' })
  })
})
