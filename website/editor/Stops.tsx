import { range as numberRange } from '@abw/badger-utils'
import { useEditor } from './Context'
import Stop from './Stop'

const Stops = () => {
  const { options } = useEditor()
  return (
    <g className="stops">
      { numberRange(0, 100, options.show5s ? 5 : 10).map(
        stop => <Stop key={stop} stop={stop}/>
      )}
    </g>
  )
}

export default Stops
