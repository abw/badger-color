import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Fields, createForm, defineFields } from '@abw/badger-react-ui'
import type { FormObject } from '@abw/badger-react-ui'
import { URLS } from '@/site/URLS'
import { WITHOUT_ASKING } from '@/site/navigation'
import NameField from '@/ui/NameField'
import URIField from '@/ui/URIField'
import FormFooter from '@/ui/Controls/FormFooter'
import { isWebURL, nameToURI } from '@/lib/utils'
import { usePalette } from '@/palettes/usePalette'
import type { PaletteDetails } from '@/palettes/state/Palettes'

const { Form } = createForm<PaletteDetails>()

const fields = defineFields<PaletteDetails>({
  name: {
    label: 'Name',
    required: true,
    help: 'A name for the palette',
  },
  uri: {
    label: 'URI',
    required: true,
    help: 'A unique identifier used for links',
    prepareValue: value => nameToURI(value),
    validateOnChange: true,
    minValidateLength: 1,
  },
  comment: {
    label: 'Comment',
    help: 'An optional comment about this palette'
  },
  source: {
    label: 'Source',
    help: 'An optional URL indicating the source of the palette',
    validate: value => {
      if (value && ! isWebURL(value)) {
        throw 'The source should be a URL starting with http:// or https://'
      }
      return value
    }
  }
})

const EditForm = ({ close }: { close: () => void }) => {
  const navigate = useNavigate()
  const { palette, palettes, range, editPalette } = usePalette()
  const [form, setForm] = useState<FormObject<PaletteDetails>>()
  const { name, uri, comment='', source='' } = palette

  const onSubmit = (details: PaletteDetails) => {
    // The URI may have changed, in which case this component is unmounted
    // before an onSuccess handler would be called, so navigate here instead
    editPalette(palette, details)
    close()
    // Stay in the range editor, if it's open, to keep any unsaved changes
    navigate(
      range
        ? URLS.palette.range(details.uri, range.uri)
        : URLS.palette.home(details.uri),
      WITHOUT_ASKING
    )
    return { ok: true }
  }

  return (
    <>
      <Form
        fields={fields}
        values={{ name, uri, comment, source }}
        onLoad={setForm}
        onSubmit={onSubmit}
      >
        <NameField/>
        <URIField current={uri} existing={palettes}/>
        <Fields names="comment source" wide/>
      </Form>
      <FormFooter
        close={close}
        submit={e => form?.submit(e)}
      />
    </>
  )
}

export default EditForm
