import Specs from './Specs'
import SpecsTable from './SpecsTable'
import { Icon } from '@abw/badger-react-ui'
import { usePalettes } from '@/palettes/Context'
import type { Stop } from '@/lib/types'

type InfoProps = {
  color: Stop
  stop: number | string
  showLock?: boolean
  showStop?: boolean    // always show the stop, not only when info is enabled
}

export const Info = ({
  color,
  stop,
  showLock,
  showStop,
}: InfoProps) => {
  const { options } = usePalettes()
  return (
    <div className="info">
      <div className="flex space">
        <div className="stop">
          { (options.info || showStop) && stop }
        </div>
        <div className="locked small">
          { showLock && color.locked && <Icon name="locked"/> }
        </div>
      </div>
      { options.info
        ? <Specs color={color}/>
        : <div className="tooltip pad-1">
            <SpecsTable color={color}/>
          </div>
      }
    </div>
  )
}

export default Info
