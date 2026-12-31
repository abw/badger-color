import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePalettes } from '@/palettes/Context'
import UploadRange from '@/upload/Range'
import { URLS } from '../URLS'
import AddButtons from './AddButtons'
import Range from './Range'
import type { Palette } from '@/lib/types'

const PaletteMenu = ({ palette }: { palette: Palette }) => {
  const navigate = useNavigate()
  const { createRange } = usePalettes()
  const [upload, setUpload] = useState(false)
  const ranges = Object.values(palette.ranges)
  const colors = ranges.filter( range => ! range.greyscale )
  const greys  = ranges.filter( range => range.greyscale )
  const newRange = () =>
    navigate(URLS.palette.range(palette.uri, createRange(palette).uri))

  return (
    <>
      <div className="ranges menu">
        <div className="flex space end pad-v">
          <h4 className="mar-v-none">Ranges</h4>
          <AddButtons
            uploadLabel="Upload a range"
            onUpload={() => setUpload(true)}
            addLabel="Add a range"
            onAdd={newRange}
          />
        </div>
        { colors.map(
          range =>
            <Range
              key={range.uri}
              palette={palette}
              range={range}
            />
        )}
        { Boolean(greys.length) &&
          <div className="pad-v">
            <h4 className="mar-v-none">Greyscales</h4>
            { greys.map(
              range =>
                <Range
                  key={range.uri}
                  palette={palette}
                  range={range}
                />
            )}
          </div>
        }
      </div>
      { upload &&
        <UploadRange
          palette={palette}
          close={() => setUpload(false)}
        />
      }
    </>
  )
}

export default PaletteMenu
