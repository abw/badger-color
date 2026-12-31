import type { Curve, CurveName, Curves } from '@/lib/types'
import type { RangeState } from './Range'

// Functions to change the curves in the working copy of a range
export function curvesActions({ savedRange, setRange }: RangeState) {
  const setCurves = (update: (curves: Curves) => Curves) =>
    setRange( range => range && ({ ...range, curves: update(range.curves) }) )

  const modCurve = (item: CurveName, changes: Partial<Curve>) =>
    setCurves(
      curves => ({ ...curves, [item]: { ...curves[item], ...changes } })
    )

  // Go back to the saved curves, or only the h, s or l curve
  const resetCurves = () =>
    savedRange && setCurves( () => savedRange.curves )

  const resetCurveItem = (item: CurveName) =>
    savedRange && modCurve(item, savedRange.curves[item])

  return {
    modCurve,
    resetCurves,
    resetCurveItem
  }
}
