import Link from '@/site/Link'
import { URLS } from '@/site/URLS'
import { Swatch } from '@/color/Swatch'
import { Swatches } from '@/color/Swatches'
import { usePalette } from '@/palettes/usePalette'
import type { Range as RangeType } from '@/lib/types'

const Range = ({ range }: { range: RangeType }) => {
  const { palette, options } = usePalette()
  return (
    <div className="range">
      { options.names && <h2>{range.name}</h2> }
      <Link to={URLS.palette.range(palette.uri, range.uri)}>
        <Swatches>
          { stop =>
            <Swatch
              key={stop}
              stop={stop}
              color={range.stops[stop]}
              clickable
            />
          }
        </Swatches>
      </Link>
    </div>
  )
}

export default Range
