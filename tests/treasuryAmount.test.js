import { describe, it, expect } from 'vitest'
import { parseTreasuryAmount } from '../src/treasuryAmount.js'

describe('parseTreasuryAmount', () => {
  it('accepts an explicit plus sign', () => {
    expect(parseTreasuryAmount('+1000')).toBe(1000)
    expect(parseTreasuryAmount(' + 1 000 ')).toBe(1000)
  })

  it('accepts plain and negative integers', () => {
    expect(parseTreasuryAmount('1000')).toBe(1000)
    expect(parseTreasuryAmount('-1000')).toBe(-1000)
    expect(parseTreasuryAmount('−1000')).toBe(-1000)
  })

  it('rejects empty, fractional, unsafe and non-numeric input', () => {
    expect(parseTreasuryAmount('')).toBeNull()
    expect(parseTreasuryAmount('   ')).toBeNull()
    expect(parseTreasuryAmount('0')).toBeNull()
    expect(parseTreasuryAmount('+0')).toBeNull()
    expect(parseTreasuryAmount('1.5')).toBeNull()
    expect(parseTreasuryAmount('1,5')).toBeNull()
    expect(parseTreasuryAmount('9007199254740992')).toBeNull()
    expect(parseTreasuryAmount('abc')).toBeNull()
  })
})
