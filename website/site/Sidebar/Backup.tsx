import { useState } from 'react'
import { now } from '@abw/badger-timestamp'
import { Button } from '@abw/badger-react-ui'
import { createBackup } from '@/lib/backup/index'
import { download, toJSON } from '@/lib/utils'
import { usePalettes } from '@/palettes/Context'
import UploadBackup from '@/upload/Backup'
import Theme from '../Theme'

// Buttons to back up all the user's palettes and restore them
const Backup = () => {
  const { palettes } = usePalettes()
  const [upload, setUpload] = useState(false)
  const backup = () =>
    download(
      toJSON(createBackup(palettes)),
      `badger-color-backup-${now().kebab()}.json`
    )

  return (
    <>
      <div className="smaller flex gap-2 mar-t-2">
        { Boolean(Object.keys(palettes).length) &&
          <Button
            color={Theme.colors.download}
            text="Back Up All"
            iconLeft="download"
            onClick={backup}
            outline
          />
        }
        <Button
          color="violet"
          text="Restore"
          iconLeft="upload"
          onClick={() => setUpload(true)}
          outline
        />
      </div>
      { upload && <UploadBackup close={() => setUpload(false)}/> }
    </>
  )
}

export default Backup
