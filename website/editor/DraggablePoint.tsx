import { useState } from 'react'
import { clamper } from '@/lib/utils'
import { useEditor } from './Context'
import type { Point } from '@/lib/types'

type DraggablePointProps = {
  x: number
  y: number
  setXY: (point: Point) => void
  minX?: number
  minY?: number
  maxX?: number
  maxY?: number
  radius?: number
  className?: string
}

const DraggablePoint = ({
  x, y,
  setXY,
  minX=0,
  minY=0,
  maxX=100,
  maxY=100,
  radius=3,
  className='control-point'
}: DraggablePointProps) => {
  const { svgRef } = useEditor()
  const [drag, setDrag] = useState(false)
  const [enter, setEnter] = useState(false)
  const clampX = clamper(minX, maxX)
  const clampY = clamper(minY, maxY)

  // convert the mouse position to the coordinates used in the graph
  const cursorPoint = (e: { clientX: number, clientY: number }): Point => {
    const CTM = svgRef.current?.getScreenCTM()
    return CTM
      ? {
          x: (e.clientX - CTM.e) / CTM.a,
          y: (e.clientY - CTM.f) / CTM.d
        }
      : { x, y }
  }

  const mouseDown = (e: React.MouseEvent) => {
    // the mouse might not be exactly in the centre of the point
    const start  = cursorPoint(e)
    const offset = { x: start.x - x, y: start.y - y }

    const mouseMove = (e: MouseEvent) => {
      const point = cursorPoint(e)
      setXY({
        x: clampX(point.x - offset.x),
        y: clampY(point.y - offset.y)
      })
    }
    const mouseUp = () => {
      setDrag(false)
      window.removeEventListener('mousemove', mouseMove)
    }
    setDrag(true)
    window.addEventListener('mousemove', mouseMove)
    window.addEventListener('mouseup', mouseUp, { once: true })
  }

  return (
    <circle
      cx={x}
      cy={y}
      r={radius}
      className={`${className} ${enter ? 'hover' : ''} ${drag ? 'drag' : ''}`}
      onMouseDown={mouseDown}
      onMouseEnter={() => setEnter(true)}
      onMouseLeave={() => setEnter(false)}
    />
  )
}

export default DraggablePoint
