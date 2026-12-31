import { range as numberRange } from '@abw/badger-utils'
import { bezier } from '@/lib/utils'
import { useEditor } from './Context'
import DraggablePoint from './DraggablePoint'

const END_RADIUS     = 3
const CONTROL_RADIUS = 2.5
const polyPoints = numberRange(0, 100)

const Curve = () => {
  const { curve, yFactor, moveMin, moveMax, moveControl } = useEditor()
  const { minControl, maxControl } = curve
  const min  = curve.min / yFactor
  const max  = curve.max / yFactor
  const minY = minControl.y / yFactor
  const maxY = maxControl.y / yFactor
  const points = polyPoints.map(
    n => [
      bezier(n / 100, 0, minControl.x, maxControl.x, 100),
      bezier(n / 100, min, minY, maxY, max)
    ].join(',')
  )
  return (
    <g className="curve">
      <line
        x1="0"
        y1={min}
        x2={minControl.x}
        y2={minY}
        className="control-line"
      />
      <line
        x1="100"
        y1={max}
        x2={maxControl.x}
        y2={maxY}
        className="control-line"
      />
      <polyline points={points.join(' ')}/>
      <DraggablePoint
        x={0}
        y={min}
        maxX={0}
        setXY={moveMin}
        radius={END_RADIUS}
        className="min end point"
      />
      <DraggablePoint
        x={minControl.x}
        y={minY}
        setXY={moveControl('minControl')}
        radius={CONTROL_RADIUS}
        className="min control point"
      />
      <DraggablePoint
        x={maxControl.x}
        y={maxY}
        setXY={moveControl('maxControl')}
        radius={CONTROL_RADIUS}
        className="max control point"
      />
      <DraggablePoint
        x={100}
        y={max}
        setXY={moveMax}
        radius={END_RADIUS}
        className="max end point"
      />
    </g>
  )
}

export default Curve
