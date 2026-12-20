import { describe, expect, it } from 'vitest'
import { normalizeCoinId } from './normalizeCoinId.js'

describe('normalizeCoinId', () => {
  it('parses numeric and hex coin IDs as ids', () => {
    expect(normalizeCoinId(60)).toEqual({ type: 'id', value: 60 })
    expect(normalizeCoinId('60')).toEqual({ type: 'id', value: 60 })
    expect(normalizeCoinId('0x3c')).toEqual({ type: 'id', value: 60 })
  })

  it('keeps digit-prefixed coin symbols as names instead of parsing leading digits', () => {
    expect(normalizeCoinId('1inch')).toEqual({ type: 'name', value: '1inch' })
    expect(normalizeCoinId('0xbtc')).toEqual({ type: 'name', value: '0xbtc' })
    expect(normalizeCoinId('3crv')).toEqual({ type: 'name', value: '3crv' })
    expect(normalizeCoinId('ETH')).toEqual({ type: 'name', value: 'eth' })
    expect(normalizeCoinId('btcLegacy')).toEqual({ type: 'name', value: 'btcLegacy' })
  })
})
