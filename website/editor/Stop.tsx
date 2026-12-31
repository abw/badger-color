import { useEditor } from './Context'
import DraggablePoint from './DraggablePoint'

const STOP_RADIUS   = 2
const LOCKED_RADIUS = 1.8

const Stop = ({ stop }: { stop: number }) => {
  const { stops, curveName, yFactor, moveStop } = useEditor()
  const color = stops[stop]
  const y = color[curveName] / yFactor
  return color.locked
    ? <circle
        cx={stop}
        cy={y}
        r={LOCKED_RADIUS}
        className="locked"
      />
    : <DraggablePoint
        x={stop}
        y={y}
        setXY={moveStop(stop)}
        minX={stop}
        maxX={stop}
        radius={STOP_RADIUS}
        className="stop"
      />
}

export default Stop
