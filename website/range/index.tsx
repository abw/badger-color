import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { usePalette } from '@/palettes/usePalette'
import NotFound from '@/ui/NotFound'
import RangeEditor from './RangeEditor'

const Range = () => {
  const { ruri='' } = useParams()
  const { palette, range, openRange, closeRange } = usePalette()
  const { uri } = palette

  // Start with a new working copy when a different range is selected, but not
  // when the palette changes, as that would lose any uncommitted changes
  useEffect(
    () => openRange(palette, ruri),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [uri, ruri]
  )

  // Discard the working copy when leaving the page
  useEffect(
    () => closeRange,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  if (! palette.ranges[ruri]) {
    return <NotFound type="range" uri={ruri}/>
  }
  if (ruri !== range?.uri) {
    return <div className="loading">Loading...</div>
  }
  return <RangeEditor/>
}

export default Range
