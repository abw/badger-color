import { useState } from 'react'
import { now } from '@abw/badger-timestamp'
import { Button, Errors, Field, createForm } from '@abw/badger-react-ui'
import type { FormObject } from '@abw/badger-react-ui'
import Theme from '@/site/Theme'
import { download } from '@/lib/utils'
import { findFormat, formats } from './formats'
import type { Palette } from '@/lib/types'

type DownloadValues = {
  format: string
  brandColor: string
}

const { Form } = createForm<DownloadValues>()

type DownloadFormProps = {
  palette: Palette
  close: () => void
}

const DownloadForm = ({ palette, close }: DownloadFormProps) => {
  const [form, setForm] = useState<FormObject<DownloadValues>>()
  const [format, setFormat] = useState(formats[0])
  const ranges  = Object.values(palette.ranges)
  const isEmpty = ranges.length === 0
  const brandColor = palette.ranges.blue
    ? 'blue'
    : ranges[0]?.uri ?? ''

  const onSubmit = async (values: DownloadValues) => {
    const { create, suffix } = findFormat(values.format)
    const data = await create({ palette, brandColor: values.brandColor || brandColor })
    download(data, `${palette.uri}-${now().kebab()}${suffix}`)
    close()
    return { ok: true }
  }

  return (
    <>
      <Form
        values={{ format: format.name, brandColor }}
        onLoad={setForm}
        onSubmit={onSubmit}
      >
        <Field
          type="radio"
          name="format"
          label="Format"
          optionClass="mar-b-2"
          options={
            formats
              // the others need at least one color
              .filter( ({ hasBrandColor }) => ! (isEmpty && hasBrandColor) )
              .map( ({ name, text }) => ({ value: name, text }) )
          }
          onChange={field => setFormat(findFormat(String(field.value)))}
          border
        />
        { format.hasBrandColor &&
          <Field
            type="select"
            name="brandColor"
            label="Brand Color"
            help="The range to use for the brand color"
            options={ranges.map( ({ uri, name }) => ({ value: uri, text: name }) )}
          />
        }
        <Errors className="error alert border mar-t-4"/>
      </Form>
      { isEmpty &&
        <p>
          You can also download a palette as CSS, Tailwind or SCSS once it has
          some color ranges.
        </p>
      }
      <footer className="flex space mar-t-8">
        <Button
          color={Theme.colors.cancel}
          text="Cancel"
          iconRight="cross"
          onClick={close}
          outline
        />
        <Button
          color={Theme.colors.download}
          text="Download"
          iconRight="download"
          onClick={e => form?.submit(e)}
        />
      </footer>
    </>
  )
}

export default DownloadForm
