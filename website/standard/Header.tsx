import Source from '@/ui/Source'
import Controls from './Controls'
import type { Palette } from '@/lib/types'

const Header = ({ palette }: { palette: Palette }) =>
  <header>
    <div className="flex space start">
      <div>
        <h1>{palette.name}</h1>
        <div className="info">
          { palette.comment &&
            <div className="comment">
              {palette.comment}
            </div>
          }
          { palette.source &&
            <div className="source">
              <Source source={palette.source}/>
            </div>
          }
        </div>
      </div>
      <Controls palette={palette}/>
    </div>
  </header>

export default Header
