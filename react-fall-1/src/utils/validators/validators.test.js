import { describe, expect, it } from 'vitest'
import { maxLengthCreator, required } from './validators'

describe('validators', () => {
  describe('required', () => {
    it('returns undefined when value exists', () => {
      expect(required('text')).toBeUndefined()
    })

    it('returns error when value is empty', () => {
      expect(required('')).toBe('Field is required')
      expect(required(undefined)).toBe('Field is required')
      expect(required(null)).toBe('Field is required')
    })
  })

  describe('maxLengthCreator', () => {
    const maxLength10 = maxLengthCreator(10)

    it('returns undefined when length is within limit', () => {
      expect(maxLength10('hello')).toBeUndefined()
      expect(maxLength10('1234567890')).toBeUndefined()
    })

    it('returns error when length is greater than limit', () => {
      expect(maxLength10('12345678901')).toBe('Max length is 10 symbols')
    })

    it('does not throw on empty or undefined value', () => {
      expect(() => maxLength10(undefined)).not.toThrow()
      expect(() => maxLength10('')).not.toThrow()
      expect(maxLength10(undefined)).toBeUndefined()
      expect(maxLength10('')).toBeUndefined()
    })
  })
})
