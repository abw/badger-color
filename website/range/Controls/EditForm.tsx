import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Fields, createForm, defineFields } from '@abw/badger-react-ui'
import type { FormObject } from '@abw/badger-react-ui'
import { URLS } from '@/site/URLS'
import { WITHOUT_ASKING } from '@/site/navigation'
import NameField from '@/ui/NameField'
import URIField from '@/ui/URIField'
import FormFooter from '@/ui/Controls/FormFooter'
import { nameToURI, namesToAliases } from '@/lib/utils'
import { useRange } from '@/palettes/useRange'
import type { RangeDetails } from '@/palettes/state/Range'

const { Form } = createForm<RangeDetails>()

const fields = defineFields<RangeDetails>({
  name: {
    label: 'Name',
    required: true,
    help: 'A name for the range'
  },
  uri: {
    label: 'URI',
    required: true,
    help: 'A unique identifier used for links',
    prepareValue: value => nameToURI(value),
    validateOnChange: true,
    minValidateLength: 1,
  },
  aliases: {
    label: 'Aliases',
    help: 'Any aliases for this range',
    prepareValue: value => namesToAliases(value ?? ''),
    validateOnChange: true,
    minValidateLength: 1,
  },
  greyscale: {
    type:  'checkbox',
    text:  'Greyscale',
    help:  'Set this for grey ranges (used for sorting)'
  },
})

const EditForm = ({ close }: { close: () => void }) => {
  const navigate = useNavigate()
  const { palette, range, editRange } = useRange()
  const [form, setForm] = useState<FormObject<RangeDetails>>()
  const { name, uri, aliases, greyscale } = range

  const onSubmit = (details: RangeDetails) => {
    // navigate here rather than in onSuccess - see palette/Controls/EditForm
    editRange(palette, range.uri, details)
    close()
    navigate(URLS.palette.range(palette.uri, details.uri), WITHOUT_ASKING)
    return { ok: true }
  }

  return (
    <>
      <Form
        fields={fields}
        values={{ name, uri, aliases, greyscale }}
        onLoad={setForm}
        onSubmit={onSubmit}
      >
        <NameField/>
        <URIField current={uri} existing={palette.ranges}/>
        <Fields names="aliases greyscale" wide/>
      </Form>
      <FormFooter
        close={close}
        submit={e => form?.submit(e)}
      />
    </>
  )
}

export default EditForm
