import { Swatch } from '@/color/Swatch'
import { Swatches } from '@/color/Swatches'
import { useRange } from '@/palettes/useRange'

const CurrentSwatches = () => {
  const { savedRange } = useRange()
  return (
    <Swatches>
      { stop =>
        <Swatch
          key={stop}
          stop={stop}
          color={savedRange.stops[stop]}
          showLock
        />
      }
    </Swatches>
  )
}

export default CurrentSwatches
