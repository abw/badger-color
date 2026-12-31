import { Route, Routes } from 'react-router-dom'
import Link from '../Link'
import { URLS } from '../URLS'
import PaletteMenu from './PaletteMenu'
import type { Palette as PaletteType } from '@/lib/types'

// A link to a palette with a menu of its ranges below when it's selected
const Palette = ({ palette }: { palette: PaletteType }) => {
  const home = URLS.palette.home(palette.uri)
  return (
    <div>
      <Link
        to={home}
        className="item"
        text={palette.name}
      />
      <Routes>
        <Route path={`${home}/*`} element={<PaletteMenu palette={palette}/>}/>
        <Route path="*" element={null}/>
      </Routes>
    </div>
  )
}

export default Palette
