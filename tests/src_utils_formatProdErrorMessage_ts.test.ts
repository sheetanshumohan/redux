import { describe, it, expect } from 'vitest'
import { formatProdErrorMessage } from '../formatProdErrorMessage'

describe('formatProdErrorMessage', () => {
  it('returns the expected message for a typical error code', () => {
    const code = 123
    const msg = formatProdErrorMessage(code)

    expect(msg).toBeTypeOf('string')
    expect(msg).toContain(`Minified Redux error #${code}`)
    expect(msg).toContain(`https://redux.js.org/Errors?code=${code}`)
    expect(msg).toMatch(/use the non-minified dev environment for full errors\.$/)
  })

  it('handles zero as a valid error code', () => {
    const msg = formatProdErrorMessage(0)
    expect(msg).toContain('Minified Redux error #0')
    expect(msg).toContain('https://redux.js.org/Errors?code=0')
  })

  it('handles negative error codes', () => {
    const msg = formatProdErrorMessage(-1)
    expect(msg).toContain('Minified Redux error #-1')
    expect(msg).toContain('https://redux.js.org/Errors?code=-1')
  })

  it('handles very large error codes', () => {
    const largeCode = 999999
    const msg = formatProdErrorMessage(largeCode)
    expect(msg).toContain(`Minified Redux error #${largeCode}`)
    expect(msg).toContain(`https://redux.js.org/Errors?code=${largeCode}`)
  })

  it('always ends with a single space', () => {
    const msg = formatProdErrorMessage(42)
    expect(msg.endsWith(' ')).toBeTruthy()
  })
})