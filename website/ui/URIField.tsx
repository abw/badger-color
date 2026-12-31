import { Field } from '@abw/badger-react-ui'

type URIFieldProps = {
  current: string                       // the current URI, which is allowed
  existing: Record<string, unknown>     // the things that are using other URIs
}

// A field for a URI which checks that it isn't already being used
const URIField = ({ current, existing }: URIFieldProps) => {
  const validate = (uri: unknown) => {
    if (existing[String(uri)] && uri !== current) {
      throw { value: uri, message: `${uri} is already being used` }
    }
    return { value: String(uri), message: 'URI is available' }
  }
  return (
    <Field
      name="uri"
      validate={validate}
      wide
    />
  )
}

export default URIField
