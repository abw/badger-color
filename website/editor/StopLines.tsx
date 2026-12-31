import { useEditor } from './Context'
import DraggablePoint from './DraggablePoint'

const StopLines = () => {
  const { stopX, stopY, setStopX, options, snap, yFactor } = useEditor()
  const y = stopY / yFactor
  const snapSize = options.show5s ? 5 : 10
  const snapper = (x: number) =>
    snap
      ? Math.round(x / snapSize) * snapSize
      : Math.round(x)

  return (
    <g className="stop-lines">
      <line
        x1={stopX}
        y1={0}
        x2={stopX}
        y2={y}
      />
      <line
        x1="0"
        y1={y}
        x2={stopX}
        y2={y}
      />
      <DraggablePoint
        x={stopX}
        y={0}
        maxY={0}
        setXY={({ x }) => setStopX(snapper(x))}
        radius={2.5}
      />
      <text
        x={-5}
        y={-y + 2}
        textAnchor="middle"
        transform="scale(1, -1)"
      >
        {Math.round(stopY)}
      </text>
      <text
        x={stopX}
        y={8}
        transform="scale(1, -1)"
        textAnchor="middle"
      >
        {stopX}
      </text>
    </g>
  )
}

export default StopLines
