import type { CSSProperties } from 'react'
import Link from '../Link'
import { URLS } from '../URLS'
import { hslToCSS } from '@/lib/utils'
import type { Palette, Range as RangeType } from '@/lib/types'

type RangeProps = {
  palette: Palette
  range: RangeType
}

const Range = ({ palette, range }: RangeProps) =>
  <Link
    to={URLS.palette.range(palette.uri, range.uri)}
    className="item"
    style={{
      '--active-light-background': hslToCSS(range.stops[70]),
      '--active-dark-background':  hslToCSS(range.stops[30]),
      '--swatch-background':       hslToCSS(range.stops[50])
    } as CSSProperties}
  >
    <div className="swatch"/>
    {range.name}
  </Link>

export default Range
