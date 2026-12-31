import { useRef, useState } from 'react'
import { Model } from '@abw/react-model'
import { useRange } from '@/palettes/useRange'
import { bezier, bezierInverse, clamp100, clamper, stopValueFromCurve } from '@/lib/utils'
import type { CurveName, Point } from '@/lib/types'

export type EditorProps = {
  title: string
  curveName: CurveName
  scale?: number      // maximum value on the y axis
}

type ControlName = 'minControl' | 'maxControl'

const EditorModel = ({ title, curveName, scale=100 }: EditorProps) => {
  const {
    range, options, modCurve, setStopItem, startChanges, endChanges,
    resetCurveItem, resetStopsItem, curveToStopsItem
  } = useRange()
  const { stops, curves } = range
  const curve = curves[curveName]
  const { min, max, minControl, maxControl } = curve

  // The graph is always 100 units high so this converts to and from values
  const yFactor = scale / 100
  const svgRef = useRef<SVGGElement>(null)
  const clampRange = clamper(0, scale)

  // display options
  const [showCurve, setShowCurve] = useState(true)
  const [showStops, setShowStops] = useState(true)
  const [snap, setSnap] = useState(true)

  // functions to change min, max and controls points via form input
  const changeMin = (n: number) => modCurve(curveName, { min: clampRange(n) })
  const changeMax = (n: number) => modCurve(curveName, { max: clampRange(n) })
  const changeControl = (name: ControlName, { x, y }: Point) =>
    modCurve(curveName, { [name]: { x: clamp100(x), y: clampRange(y) } })

  // functions to change min, max and control points by dragging
  const pointToValues = ({ x, y }: Point) => ({
    x: Math.round(x),
    y: Math.round(y * yFactor)
  })
  const moveMin = (point: Point) =>
    modCurve(curveName, { min: pointToValues(point).y })
  const moveMax = (point: Point) =>
    modCurve(curveName, { max: pointToValues(point).y })
  const moveControl = (name: ControlName) => (point: Point) =>
    modCurve(curveName, { [name]: pointToValues(point) })
  const moveStop = (n: number) => (point: Point) =>
    setStopItem(n, curveName, pointToValues(point).y)

  // master midpoint slider
  const mid = stopValueFromCurve(50, curve)
  const moveMid = (point: Point) => {
    const dy = pointToValues(point).y - mid
    modCurve(curveName, {
      min: clampRange(min + dy),
      max: clampRange(max + dy),
      minControl: { x: minControl.x, y: clampRange(minControl.y + dy) },
      maxControl: { x: maxControl.x, y: clampRange(maxControl.y + dy) },
    })
  }

  // functions to select a stop line by dragging
  const [stopX, setStopX] = useState(50)
  const stopTime = bezierInverse(stopX, 0, minControl.x, maxControl.x, 100)
  const stopY = bezier(stopTime, min, minControl.y, maxControl.y, max)

  return {
    title,
    curveName,
    curve,
    stops,
    svgRef,
    yFactor,
    options,
    startChanges,
    endChanges,
    // display options
    showCurve,
    setShowCurve,
    showStops,
    setShowStops,
    snap,
    setSnap,
    // curve control points
    changeMin,
    changeMax,
    changeControl,
    moveMin,
    moveMax,
    moveControl,
    mid,
    moveMid,
    // draggable stop line
    stopX,
    stopY,
    setStopX,
    // draggable stops
    moveStop,
    // reset curve and stops, or copy curve to stops
    resetCurve:   () => resetCurveItem(curveName),
    resetStops:   () => resetStopsItem(curveName),
    curveToStops: () => curveToStopsItem(curveName),
  }
}

export const { Provider, Use: useEditor } = Model(EditorModel, { name: 'Editor' })
