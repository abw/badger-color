import { Swatch } from '@/color/Swatch'
import { Swatches } from '@/color/Swatches'
import { usePalettes } from '@/palettes/Context'
import type { Range as RangeType } from '@/lib/types'

const Range = ({ range }: { range: RangeType }) => {
  const { options } = usePalettes()
  return (
    <div className="range">
      { options.names && <h2>{range.name}</h2> }
      <Swatches>
        { stop =>
          <Swatch
            key={stop}
            stop={stop}
            color={range.stops[stop]}
          />
        }
      </Swatches>
    </div>
  )
}

export default Range
