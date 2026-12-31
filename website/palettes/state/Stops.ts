import { setHex, stopValueFromCurve, hslAtStopFromCurves } from '@/lib/utils'
import type { CurveName, Curves, HSL, RangeEdits, Stop, Stops } from '@/lib/types'
import type { RangeState } from './Range'

const mapStops = (stops: Stops, fn: (stop: Stop, n: number) => Stop): Stops =>
  Object.fromEntries(
    Object.entries(stops).map(
      ([n, stop]) => [n, fn(stop, parseInt(n))]
    )
  )

// Functions to change the stops in the working copy of a range
export function stopsActions({ savedRange, changeRange }: RangeState) {
  const updateStops = (update: (range: RangeEdits) => Stops) =>
    changeRange( range => ({ ...range, stops: update(range) }) )

  const updateStop = (n: number, changes: Partial<Stop>) =>
    updateStops(
      ({ stops }) => ({ ...stops, [n]: setHex({ ...stops[n], ...changes }) })
    )

  const setStop = (n: number, hsl: HSL) =>
    updateStop(n, hsl)

  const setStopItem = (n: number, item: CurveName, value: number) =>
    updateStop(n, { [item]: value })

  const toggleLock = (n: number) =>
    updateStops(
      ({ stops }) => ({ ...stops, [n]: { ...stops[n], locked: ! stops[n].locked } })
    )

  // Go back to the saved stops
  const resetStops = () =>
    savedRange && updateStops( () => savedRange.stops )

  // Go back to the saved h, s or l for all stops
  const resetStopsItem = (item: CurveName) =>
    savedRange && updateStops(
      ({ stops }) => mapStops(
        stops,
        (stop, n) => setHex({ ...stop, [item]: savedRange.stops[n][item] })
      )
    )

  // Copy the values calculated from the curves to a single stop...
  const curvesToStop = (n: number) =>
    updateStops(
      ({ stops, curves }) => ({ ...stops, [n]: hslAtStopFromCurves(n, curves) })
    )

  // ...or to all of them, apart from those that are locked
  const curvesToStops = () =>
    updateUnlocked( (_stop, n, curves) => hslAtStopFromCurves(n, curves) )

  // ...or only the h, s or l
  const curveToStopsItem = (item: CurveName) =>
    updateUnlocked(
      (stop, n, curves) => setHex({
        ...stop,
        [item]: stopValueFromCurve(n, curves[item])
      })
    )

  const updateUnlocked = (update: (stop: Stop, n: number, curves: Curves) => Stop) =>
    updateStops(
      ({ stops, curves }) => mapStops(
        stops,
        (stop, n) => stop.locked
          ? stop
          : update(stop, n, curves)
      )
    )

  return {
    setStop,
    setStopItem,
    toggleLock,
    resetStops,
    resetStopsItem,
    curvesToStop,
    curvesToStops,
    curveToStopsItem
  }
}
