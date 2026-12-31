import { describe, expect, test } from 'vitest'
import { bezier, bezierInverse, stopValueFromCurve } from '@/lib/utils'

describe('bezier', () => {
  test('should start and end at the end points', () => {
    expect(bezier(0, 5, 10, 90, 99)).toBe(5)
    expect(bezier(1, 5, 10, 90, 99)).toBe(99)
  })

  test('should find the time for a value', () => {
    for (const x of [0, 10, 25, 50, 75, 90, 100]) {
      const t = bezierInverse(x, 0, 30, 70, 100)
      expect(Math.abs(bezier(t, 0, 30, 70, 100) - x)).toBeLessThan(0.2)
    }
  })

  test('should calculate stop values from a curve', () => {
    const curve = {
      min: 0,
      max: 100,
      minControl: { x: 30, y: 30 },
      maxControl: { x: 70, y: 70 }
    }
    expect([0, 20, 50, 80, 100].map( stop => stopValueFromCurve(stop, curve) ))
      .toEqual([0, 20, 50, 80, 100])
  })
})
