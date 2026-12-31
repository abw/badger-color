import Source from '@/ui/Source'
import { usePalette } from '@/palettes/usePalette'
import Controls from './Controls'

const Header = () => {
  const { palette } = usePalette()
  return (
    <header>
      <div className="flex space start stack-tablet">
        <h1 className="mar-v-none">{palette.name}</h1>
        <Controls/>
      </div>
      <div className="info">
        { palette.comment &&
          <div className="comment small">
            {palette.comment}
          </div>
        }
        { palette.source &&
          <div className="source small">
            <Source source={palette.source}/>
          </div>
        }
      </div>
    </header>
  )
}

export default Header
