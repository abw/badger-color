import { nameToURI } from '@/lib/utils'
import { Field, useForm } from '@abw/badger-react-ui'

// A field for a name which also sets the uri field
const NameField = () => {
  const { setValues } = useForm()
  return (
    <Field
      name="name"
      onChange={field => setValues({ uri: nameToURI(String(field.value)) })}
      wide
    />
  )
}

export default NameField
