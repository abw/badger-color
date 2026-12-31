import { Model } from '@abw/react-model'
import { usePalettes } from '../palettes/Context.jsx'

const Context = ({ palette }) => {
  const { options } = usePalettes()
  return { palette, options }
}

const generated = Model(Context)
export const { Provider, Consumer, Use: usePalette } = generated
export default generated