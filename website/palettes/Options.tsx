import { Checkbox } from '@abw/badger-react-ui'
import { usePalettes } from './Context'
import type { OptionName } from './state/Options'

const OPTIONS: { name: OptionName, text: string }[] = [
  { name: 'names',      text: 'Range Names'   },
  { name: 'info',       text: 'Swatch Info'   },
  { name: 'show5s',     text: '5 Stops'       },
  { name: 'blackWhite', text: 'Black & White' },
  { name: 'grey',       text: 'Greyscale'     },
  { name: 'tooltips',   text: 'Tooltips'      },
]

const Options = () => {
  const { options, toggleOption } = usePalettes()
  return (
    <div className="options">
      { OPTIONS.map(
        ({ name, text }) =>
          <Checkbox
            key={name}
            text={text}
            checked={options[name]}
            onChange={() => toggleOption(name)}
          />
      )}
    </div>
  )
}

export default Options
