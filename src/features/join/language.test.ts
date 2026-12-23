import { describe, expect, it } from 'vitest'
import { deviceLanguage } from './language'

describe('join page: the language follows the device', () => {
  it('takes the first of the device languages the page is written in', () => {
    expect(deviceLanguage(['en-US', 'ar'])).toBe('en')
    expect(deviceLanguage(['ar-SA', 'en'])).toBe('ar')
    expect(deviceLanguage(['ur-PK', 'en-GB', 'ar'])).toBe('en')
    expect(deviceLanguage(['EN'])).toBe('en')
  })

  it('is Arabic when the device has neither language', () => {
    expect(deviceLanguage(['ur-PK', 'hi'])).toBe('ar')
    expect(deviceLanguage([])).toBe('ar')
    expect(deviceLanguage([''])).toBe('ar')
  })
})
