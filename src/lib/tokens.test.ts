import { describe, expect, it } from 'vitest'
import { countTokens } from './tokens'

describe('countTokens', () => {
  it('returns zero for empty input with all model fits', () => {
    const info = countTokens('')
    expect(info.count).toBe(0)
    expect(info.color).toBe('green')
    expect(info.fits.length).toBeGreaterThan(0)
  })

  it('reports green for short text', () => {
    const info = countTokens('hello world')
    expect(info.count).toBeGreaterThan(0)
    expect(info.color).toBe('green')
  })

  it('reports red when over 16k tokens', () => {
    const info = countTokens('word '.repeat(20_000))
    expect(info.count).toBeGreaterThan(16_000)
    expect(info.color).toBe('red')
  })
})
