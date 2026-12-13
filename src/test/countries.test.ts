import { describe, expect, it } from 'vitest'
import { COUNTRIES, countryOptionLabel, formatInternationalPhone } from '../lib/countries'

describe('WhatsApp country selector', () => {
  it('gives every country its own flag and dialing code', () => {
    expect(COUNTRIES.length).toBeGreaterThanOrEqual(195)
    for (const country of COUNTRIES) {
      expect(country.flag).toMatch(/^\p{Regional_Indicator}{2}$/u)
      expect(country.dialCode).toMatch(/^\+\d+$/)
    }
  })

  it('adds South Africa’s code and removes the local leading zero', () => {
    expect(formatInternationalPhone('ZA', '082 123 4567')).toBe('+27821234567')
  })

  it('labels each option with just its flag and dialing code', () => {
    const southAfrica = COUNTRIES.find((country) => country.iso === 'ZA')
    if (!southAfrica) throw new Error('South Africa is missing from the country list')
    expect(countryOptionLabel(southAfrica)).toBe('🇿🇦 +27')
  })
})
