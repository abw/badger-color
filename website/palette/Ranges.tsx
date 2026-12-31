import { usePalette } from '@/palettes/usePalette'
import Range from './Range'

const Ranges = () => {
  const { palette, options } = usePalette()
  return (
    <div className={`ranges ${options.names ? 'named' : 'nameless'}`}>
      { Object.entries(palette.ranges).map(
        ([uri, range]) => <Range key={uri} range={range}/>
      )}
    </div>
  )
}

export default Ranges
