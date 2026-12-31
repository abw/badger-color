import { Swatch } from '@/color/Swatch'
import { Swatches } from '@/color/Swatches'
import { hslAtStopFromCurves } from '@/lib/utils'
import { useRange } from '@/palettes/useRange'

const CurveSwatches = () => {
  const { range, curvesToStop } = useRange()
  return (
    <Swatches>
      { n => {
        const { locked } = range.stops[n]
        return (
          <Swatch
            key={n}
            stop={n}
            color={hslAtStopFromCurves(n, range.curves)}
            overlayIcon={locked ? 'locked' : 'arrow-up'}
            onClick={locked ? undefined : () => curvesToStop(n)}
            clickable
          />
        )
      }}
    </Swatches>
  )
}

export default CurveSwatches
