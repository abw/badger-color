import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Error as ErrorAlert, Modal } from '@abw/badger-react-ui'
import { findPalette, hashToPalette, isShareHash } from '@/lib/share/index'
import { usePalettes } from '@/palettes/Context'
import { URLS } from '@/site/URLS'
import OKFooter from '@/ui/Controls/OKFooter'
import type { Palette } from '@/lib/types'

// Import the palette from a shared link and open it.  The link is replaced in
// the browser history so that it isn't imported again by going back to it.
const SharedPalette = () => {
  const { hash, pathname } = useLocation()
  const navigate = useNavigate()
  const { palettes, importPalette } = usePalettes()
  const [shared, setShared] = useState<Palette>()
  const [error, setError] = useState<string>()

  useEffect(
    () => {
      if (! isShareHash(hash)) {
        return
      }
      let current = true
      hashToPalette(hash).then(
        palette => current && setShared(palette),
        error => current && setError((error as Error).message)
      )
      return () => { current = false }
    },
    [hash]
  )

  useEffect(
    () => {
      if (shared) {
        const { uri } = findPalette(shared, palettes) ?? importPalette(shared)
        setShared(undefined)
        navigate(URLS.palette.home(uri), { replace: true })
      }
    },
    // only when there's a new shared palette, not when the others change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shared]
  )

  const close = () => {
    setError(undefined)
    navigate(pathname, { replace: true })
  }

  return error
    ? <Modal open={true} close={close} className="max-width-40rem">
        <header>
          <h2 className="mar-v-none">Shared Palette</h2>
        </header>
        <ErrorAlert icon="exclamation" border>
          The palette in this link can&apos;t be opened. {error}.
        </ErrorAlert>
        <p>
          Some apps cut off long links. Try copying the whole link again, or ask
          for the palette to be sent as a JSON file that you can upload.
        </p>
        <OKFooter close={close}/>
      </Modal>
    : null
}

export default SharedPalette
