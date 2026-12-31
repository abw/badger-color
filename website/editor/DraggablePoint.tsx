import { useId, useState } from 'react'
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
  const id = useId()
  const { svgRef, startChanges, endChanges } = useEditor()
  const [drag, setDrag] = useState(false)
  const [enter, setEnter] = useState(false)
  const clampX = clamper(minX, maxX)
  const clampY = clamper(minY, maxY)

  // convert the pointer position to the coordinates used in the graph
  const cursorPoint = (e: { clientX: number, clientY: number }): Point => {
    const CTM = svgRef.current?.getScreenCTM()
    return CTM
      ? {
          x: (e.clientX - CTM.e) / CTM.a,
          y: (e.clientY - CTM.f) / CTM.d
        }
      : { x, y }
  }

  // This works for a mouse, pen or finger
  const pointerDown = ({ pointerId, button, clientX, clientY }: React.PointerEvent) => {
    if (drag || button !== 0) {
      return
    }
    // the pointer might not be exactly in the centre of the point
    const start  = cursorPoint({ clientX, clientY })
    const offset = { x: start.x - x, y: start.y - y }

    const pointerMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) {
        return
      }
      const point = cursorPoint(e)
      setXY({
        x: clampX(point.x - offset.x),
        y: clampY(point.y - offset.y)
      })
    }
    const pointerUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) {
        return
      }
      setDrag(false)
      endChanges(id)
      window.removeEventListener('pointermove', pointerMove)
      window.removeEventListener('pointerup', pointerUp)
      window.removeEventListener('pointercancel', pointerUp)
    }
    setDrag(true)
    startChanges(id)
    window.addEventListener('pointermove', pointerMove)
    window.addEventListener('pointerup', pointerUp)
    window.addEventListener('pointercancel', pointerUp)
  }

  return (
    <circle
      cx={x}
      cy={y}
      r={radius}
      className={`draggable ${className} ${enter ? 'hover' : ''} ${drag ? 'drag' : ''}`}
      onPointerDown={pointerDown}
      onPointerEnter={() => setEnter(true)}
      onPointerLeave={() => setEnter(false)}
    />
  )
}

export default DraggablePoint
