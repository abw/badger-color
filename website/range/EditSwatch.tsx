import { useState } from 'react'
import { Modal, Field, createForm, defineFields } from '@abw/badger-react-ui'
import type { FormObject } from '@abw/badger-react-ui'
import { colorToHSL } from '@/lib/utils'
import { useRange } from '@/palettes/useRange'
import FormFooter from '@/ui/Controls/FormFooter'

type SwatchValues = {
  hex: string
}

const { Form } = createForm<SwatchValues>()

const fields = defineFields<SwatchValues>({
  hex: {
    type: 'color',
  },
})

type EditSwatchProps = {
  stop: number
  close: () => void
}

const EditSwatch = ({ stop, close }: EditSwatchProps) => {
  const { range, setStop } = useRange()
  const [form, setForm] = useState<FormObject<SwatchValues>>()

  const onSubmit = ({ hex }: SwatchValues) => {
    setStop(stop, colorToHSL(hex))
    return { ok: true }
  }

  return (
    <Modal open={true} close={close}>
      <header>
        <h2 className="mar-v-none">Edit Stop {stop}</h2>
      </header>
      <Form
        fields={fields}
        values={{ hex: range.stops[stop].hex }}
        onLoad={setForm}
        onSubmit={onSubmit}
        onSuccess={close}
      >
        <Field name="hex" wide/>
      </Form>
      <FormFooter
        close={close}
        submit={e => form?.submit(e)}
      />
    </Modal>
  )
}

export default EditSwatch
