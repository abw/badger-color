import { usePalettes } from '@/palettes/Context'
import Header from './Header'
import Range from './Range'
import type { Palette } from '@/lib/types'

const Standard = ({ palette }: { palette: Palette }) => {
  const { options } = usePalettes()
  return (
    <section className={`palette ${options.tooltips ? '' : 'no-tooltips'}`}>
      <Header palette={palette}/>
      <main>
        <div className={`ranges ${options.names ? 'named' : 'nameless'}`}>
          { Object.entries(palette.ranges).map(
            ([uri, range]) => <Range key={uri} range={range}/>
          )}
        </div>
      </main>
    </section>
  )
}

export default Standard
