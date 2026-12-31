import type { ReactNode } from 'react'
import { range as numberRange } from '@abw/badger-utils'
import { usePalettes } from '@/palettes/Context'
import Black from './Black'
import White from './White'

type SwatchesProps = {
  children: (stop: number) => ReactNode    // render the swatch for a stop
}

// A row of swatches for all the stops selected in the options
export const Swatches = ({ children }: SwatchesProps) => {
  const { options } = usePalettes()
  return (
    <div className="swatches">
      { options.blackWhite && <Black/> }
      { numberRange(0, 100, options.show5s ? 5 : 10).map(children) }
      { options.blackWhite && <White/> }
    </div>
  )
}

export default Swatches
