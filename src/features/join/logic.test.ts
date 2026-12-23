import { describe, expect, it } from 'vitest'
import { ApiError } from '@/api/http'
import { foldArabic } from './components/StepDistricts'
import {
  capacityRequest,
  chosenIn,
  EMPTY_CAPACITY,
  fieldErrorsOf,
  fileSize,
  isPilotCity,
  keptPrices,
  localName,
  megabytes,
  needsReopen,
  nextStepAfter,
  normalizeCode,
  paperProblem,
  paperSlots,
  previousStepBefore,
  priceErrors,
  priceNumber,
  resumeStep,
  sectionName,
  specialtiesOf,
  specialtyNames,
  statusKey,
  statusLink,
  stepPosition,
  timeInput,
  toggleSpecialty,
  tokenFromHash,
  tokenKey,
  wholeNumber,
} from './logic'

const STEPS = [1, 2, 3, 4, 5, 6]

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

describe('join page: steps', () => {
  it('shows the position in the list, so 6 reads "6 من 6"', () => {
    expect(stepPosition(STEPS, 1)).toEqual({ index: 1, total: 6 })
    expect(stepPosition(STEPS, 6)).toEqual({ index: 6, total: 6 })
    expect(stepPosition([1, 2, 3, 4, 6], 6)).toEqual({ index: 5, total: 5 })
  })

  it('moves next and back through step 5', () => {
    expect(nextStepAfter(STEPS, 4)).toBe(5)
    expect(nextStepAfter(STEPS, 5)).toBe(6)
    expect(nextStepAfter(STEPS, 6)).toBeNull()
    expect(previousStepBefore(STEPS, 6)).toBe(5)
    expect(previousStepBefore(STEPS, 1)).toBeNull()
  })

  it('reopens at the first unsaved step, or the end', () => {
    expect(resumeStep(STEPS, { nextStep: 4, completed: false })).toBe(4)
    expect(resumeStep(STEPS, { nextStep: 5, completed: false })).toBe(5)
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

describe('join page: services by specialty (step 2)', () => {
  const service = (id: string, sub: string, subEn = '') => ({ id, nameAr: id, nameEn: id.toUpperCase(), subcategoryNameAr: sub, subcategoryNameEn: subEn })
  const CATALOG = [
    { id: 'c1', nameAr: 'أجهزة خربت', nameEn: 'Appliances', iconUrl: null, services: [service('a1', 'التكييف', 'Air conditioning'), service('f1', 'الثلاجات'), service('a2', 'التكييف', 'Air conditioning')] },
    { id: 'c2', nameAr: 'شغل بيت', nameEn: 'Home', iconUrl: null, services: [service('p1', 'السباكة'), service('e1', 'الكهرباء'), service('n1', 'النجارة')] },
  ]
  const [ac, fridges] = specialtiesOf(CATALOG)

  it('says the catalog sections in provider wording, and keeps a name it does not know', () => {
    expect(CATALOG.map((c) => sectionName(c))).toEqual(['أجهزة عطلانة', 'صيانة منزلية'])
    expect(sectionName({ nameAr: ' تنظيف ' })).toBe('تنظيف')
  })

  it('names sections, specialties and services in English on an English page, and falls back to Arabic', () => {
    expect(CATALOG.map((c) => sectionName(c, 'en'))).toEqual(['Appliances', 'Home'])
    expect(sectionName({ nameAr: 'شغل بيت', nameEn: ' ' }, 'en')).toBe('صيانة منزلية')
    expect(localName('en', ac.name, ac.nameEn)).toBe('Air conditioning')
    expect(localName('en', fridges.name, fridges.nameEn)).toBe('الثلاجات')
    expect(localName('ar', ac.name, ac.nameEn)).toBe('التكييف')
    expect(specialtyNames(CATALOG, ['a1', 'f1', 'p1'], 2, 'en')).toEqual({ names: 'Air conditioning, الثلاجات', more: 1 })
  })

  it('groups each section by subcategory, in catalog order', () => {
    expect(specialtiesOf(CATALOG).map((s) => [s.categoryId, s.name, s.services.map((x) => x.id)])).toEqual([
      ['c1', 'التكييف', ['a1', 'a2']],
      ['c1', 'الثلاجات', ['f1']],
      ['c2', 'السباكة', ['p1']],
      ['c2', 'الكهرباء', ['e1']],
      ['c2', 'النجارة', ['n1']],
    ])
    expect(new Set(specialtiesOf(CATALOG).map((s) => s.key)).size).toBe(5)
  })

  it('takes a whole specialty on one tap, and drops it on the next', () => {
    expect(toggleSpecialty(['f1'], ac)).toEqual(['f1', 'a1', 'a2'])
    expect(toggleSpecialty(['f1', 'a1', 'a2'], ac)).toEqual(['f1'])
    // Part of it chosen: the tap clears it, it does not top it up.
    expect(toggleSpecialty(['a2', 'f1'], ac)).toEqual(['f1'])
    expect(chosenIn(ac, new Set(['a2', 'f1']))).toBe(1)
    expect(chosenIn(fridges, new Set(['a2']))).toBe(0)
  })

  it('names the chosen specialties in the answer', () => {
    expect(specialtyNames(CATALOG, ['a2', 'p1'])).toEqual({ names: 'التكييف، السباكة', more: 0 })
    expect(specialtyNames(CATALOG, ['a1', 'f1', 'p1', 'e1', 'n1'])).toEqual({ names: 'التكييف، الثلاجات، السباكة', more: 2 })
    expect(specialtyNames(CATALOG, [])).toEqual({ names: '', more: 0 })
  })
})

describe('join page: usual prices (step 5)', () => {
  it('reads prices as people type them', () => {
    expect(priceNumber('150')).toBe(150)
    expect(priceNumber(' ١٥٠ ')).toBe(150)
    expect(priceNumber('1,500')).toBe(1500)
    expect(priceNumber('99.5')).toBe(99.5)
    expect(priceNumber('99٫5')).toBe(99.5)
    expect(priceNumber('')).toBeNull()
    expect(priceNumber('abc')).toBeNull()
    expect(priceNumber('1.234')).toBeNull()
  })

  it('keeps only services still picked, at most three, in the order chosen', () => {
    const drafts = [
      { serviceId: 'a', price: '100' },
      { serviceId: 'gone', price: '50' },
      { serviceId: 'b', price: '200' },
      { serviceId: 'c', price: '300' },
      { serviceId: 'd', price: '400' },
    ]
    expect(keptPrices(drafts, ['a', 'b', 'c', 'd'], 3).map((d) => d.serviceId)).toEqual(['a', 'b', 'c'])
  })

  it('flags an empty, zero or too high price with the server keys', () => {
    const errors = priceErrors(
      [
        { serviceId: 'a', price: '' },
        { serviceId: 'b', price: '0' },
        { serviceId: 'c', price: '250' },
        { serviceId: 'd', price: '200000' },
      ],
      100_000,
      'bad',
    )
    expect(errors).toEqual({ 'prices[0].price': 'bad', 'prices[1].price': 'bad', 'prices[3].price': 'bad' })
  })
})

describe('join page: the status link (note 101)', () => {
  it('is kept apart from the resume token and carries the token after #', () => {
    expect(statusKey('PILOT-07')).toBe('siana-join-status:PILOT-07')
    expect(statusKey('PILOT-07')).not.toBe(tokenKey('PILOT-07'))
    expect(statusLink('https://x.test', 'abc_DEF-123')).toBe('https://x.test/join/status#abc_DEF-123')
  })

  it('reads only a plausible token from the hash', () => {
    const token = 'A'.repeat(43)
    expect(tokenFromHash(`#${token}`)).toBe(token)
    expect(tokenFromHash('')).toBeNull()
    expect(tokenFromHash('#short')).toBeNull()
    expect(tokenFromHash('#<script>alert(1)</script>xxxxxxxxxxxxxxx')).toBeNull()
  })
})
