import Info from './Info'
import { classes, Icon } from '@abw/badger-react-ui'
import { usePalettes } from '@/palettes/Context'
import { hslToCSS, hslToGrey, hslToLuminance } from '@/lib/utils'
import type { Stop } from '@/lib/types'

export type SwatchProps = {
  color: Stop
  stop: number
  onClick?: () => void
  clickable?: boolean
  showLock?: boolean      // show an icon if the stop is locked
  overlayIcon?: string    // icon to show when hovering over the swatch
  className?: string
}

export const Swatch = ({
  color,
  stop,
  onClick,
  clickable = Boolean(onClick),
  showLock,
  overlayIcon,
  className
}: SwatchProps) => {
  const { options } = usePalettes()
  return (
    <div
      className={
        classes(
          'swatch always-tooltip',
          hslToLuminance(color) > 0.5 ? 'light' : 'dark',
          { clickable },
          className
        )
      }
      onClick={onClick}
      data-tooltip={options.info ? null : 'bottom'}
      style={{
        backgroundColor: options.grey ? hslToGrey(color) : hslToCSS(color)
      }}
    >
      <Info
        color={color}
        stop={stop}
        showLock={showLock}
      />
      { overlayIcon &&
        <div className="hover-overlay">
          <Icon name={overlayIcon}/>
        </div>
      }
    </div>
  )
}

export default Swatch
