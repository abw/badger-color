import { missingPalettes, parseBackup } from '@/lib/backup/index'
import { usePalettes } from '@/palettes/Context'
import Upload from './Upload'
import type { Palette } from '@/lib/types'

const UploadBackup = ({ close }: { close: () => void }) => {
  const { palettes, restorePalettes } = usePalettes()

  const describe = (backup: Palette[]) => {
    const missing = missingPalettes(backup, palettes)
    const renamed = missing.filter( ({ uri }) => palettes[uri] )
    return (
      <>
        <p>
          Loaded {backup.length} palettes. {missing.length} will be added
          and {backup.length - missing.length} are the same as those that you
          already have.
        </p>
        { Boolean(renamed.length) &&
          <p>
            Your own palettes won&apos;t be replaced. These are different in the
            backup so they will be added with a new
            name: <b>{renamed.map( ({ name }) => name ).join(', ')}</b>
          </p>
        }
      </>
    )
  }

  return (
    <Upload
      type="Backup"
      parse={parseBackup}
      describe={describe}
      onImport={restorePalettes}
      close={close}
    />
  )
}

export default UploadBackup
