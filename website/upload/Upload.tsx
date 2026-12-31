import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Error as ErrorAlert, Icon, Info, Modal, Success } from '@abw/badger-react-ui'

type UploadProps<Data> = {
  type: string                          // e.g. 'Palette'
  parse: (json: unknown) => Data        // throws an error if it's not valid
  describe: (data: Data) => ReactNode   // e.g. 'Loaded Blue range'
  onImport: (data: Data) => void
  close: () => void
}

type Status<Data> = {
  filename: string
  data?: Data
  error?: string
}

// Upload and check a JSON file.  See Palette and Range for the types of file.
function Upload<Data>({
  type,
  parse,
  describe,
  onImport,
  close
}: UploadProps<Data>) {
  const id = useId()
  const [status, setStatus] = useState<Status<Data>>()

  const selectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (! file) {
      return
    }
    const filename = file.name
    try {
      setStatus({ filename, data: parse(JSON.parse(await file.text())) })
    }
    catch (error) {
      setStatus({
        filename,
        error: error instanceof SyntaxError
          ? 'Not a valid JSON file.'
          : `Not a valid ${type.toLowerCase()} file. ${(error as Error).message}.`
      })
    }
  }

  const importData = (data: Data) => {
    onImport(data)
    close()
  }

  return (
    <Modal open={true} close={close} className="max-width-40rem">
      <header>
        <h2 className="mar-v-none">
          Upload a {type}
        </h2>
      </header>
      { status
        ? <section className="mar-b-4">
            <UploadStatus status={status} describe={describe}/>
          </section>
        : <Info icon="info" border>
            <p>
              Click the button to select a {type.toLowerCase()} data file to
              upload. This should be a <code>.json</code> file that you&apos;ve
              previously downloaded from this app.
            </p>
          </Info>
      }
      <div className="flex space">
        <label
          htmlFor={id}
          className="blue button"
        >
          <Icon name="upload" className="icon-left" fixedWidth/> Select File
        </label>
        <input
          id={id}
          type="file"
          accept=".json"
          onChange={selectFile}
          className="file invisible"
        />
        { status?.data !== undefined &&
          <Button
            color="green"
            iconRight="check"
            text={`Import ${type}`}
            onClick={() => importData(status.data!)}
          />
        }
      </div>
      <footer>
        <Button
          className="grey"
          iconRight="cross"
          onClick={close}
          text="Cancel"
          outline
        />
      </footer>
    </Modal>
  )
}

type UploadStatusProps<Data> = Pick<UploadProps<Data>, 'describe'> & {
  status: Status<Data>
}

function UploadStatus<Data>({ status, describe }: UploadStatusProps<Data>) {
  const filename = <h4 className="font-mono mar-b-2">{status.filename}</h4>
  return status.data === undefined
    ? <ErrorAlert icon="exclamation" border>
        {filename}
        {status.error}
      </ErrorAlert>
    : <Success icon="check" border>
        {filename}
        {describe(status.data)}
      </Success>
}

export default Upload
