import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePalettes } from '@/palettes/Context'
import UploadPalette from '@/upload/Palette'
import { URLS } from '../URLS'
import AddButtons from './AddButtons'
import Backup from './Backup'
import Palette from './Palette'

const MyPalettes = () => {
  const navigate = useNavigate()
  const { palettes, createPalette } = usePalettes()
  const [upload, setUpload] = useState(false)
  const newPalette = () =>
    navigate(URLS.palette.home(createPalette().uri))
  const myPalettes = Object.values(palettes)

  return (
    <>
      <div className="menu">
        <div className="flex space start mar-b-2">
          <h3 className="mar-v-none">My Palettes</h3>
          <AddButtons
            uploadLabel="Upload a palette"
            onUpload={() => setUpload(true)}
            addLabel="Create a new palette"
            onAdd={newPalette}
          />
        </div>
        { myPalettes.length
          ? myPalettes.map(
            palette => <Palette key={palette.uri} palette={palette}/>
          )
          : <div className="small pad-l-2 fgc-50">No custom palettes</div>
        }
        <Backup/>
      </div>
      { upload && <UploadPalette close={() => setUpload(false)}/> }
    </>
  )
}

export default MyPalettes
