import { compose } from '@reduxjs/toolkit'
import { expectTypeOf } from 'vitest'

describe('compose', () => {
  test('should compose functions correctly', () => {
    const a = (x: number) => x + 1
    const b = (x: number) => x * 2
    const c = (x: number) => x - 3

    const composed = compose(a, b, c)
    expectTypeOf(composed(10)).toBeNumber()
  })

  test