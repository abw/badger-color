import { useEditor } from './Context'
import DraggablePoint from './DraggablePoint'

const X = 110

const Master = () => {
  const { mid, moveMid, yFactor } = useEditor()
  const y = mid / yFactor
  return (
    <g className="master">
      <line
        x1={X}
        y1={0}
        x2={X}
        y2={100}
        className="slider"
      />
      <line
        x1={50}
        y1={y}
        x2={X}
        y2={y}
        className="dashed"
      />
      <DraggablePoint
        x={X}
        y={y}
        minX={X}
        maxX={X}
        setXY={moveMid}
        radius={2.5}
      />
      <text
        x={116}
        y={-y + 1.5}
        textAnchor="middle"
        transform="scale(1, -1)"
      >
        {Math.round(mid)}
      </text>
    </g>
  )
}

export default Master
