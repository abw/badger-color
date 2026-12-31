import { useEffect } from 'react'
import { Outlet, useParams } from 'react-router-dom'
import { usePalettes } from '@/palettes/Context'
import NotFound from '@/ui/NotFound'
import Header from './Header'

const Palette = () => {
  const { puri='' } = useParams()
  const { palettes, palette, selectPalette, options } = usePalettes()

  useEffect(
    () => selectPalette(puri),
    [puri, selectPalette]
  )

  if (! palettes[puri]) {
    return <NotFound type="palette" uri={puri}/>
  }
  if (puri !== palette?.uri) {
    return <div className="loading">Loading...</div>
  }

  return (
    <section className={`palette ${options.tooltips ? '' : 'no-tooltips'}`}>
      <Header/>
      <Outlet/>
    </section>
  )
}

export default Palette
