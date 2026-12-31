import { useState } from 'react'
import Theme from '@/site/Theme'
import AllExamples from '@/examples/index'
import { Checkbox } from '@abw/badger-react-ui'
import { useTheme } from '@abw/react-night-and-day'
import { rangeCSSItems } from '@/lib/utils'
import ControlDialog from './ControlDialog'
import OKFooter from './OKFooter'
import type { Range } from '@/lib/types'
import type { ControlButtonProps } from './ControlButton'

type ExamplesProps = Pick<ControlButtonProps, 'label' | 'tooltip'> & {
  title: string
  ranges: Range[]
}

// Examples of page elements using each of the ranges
const Examples = ({ title, ranges, ...props }: ExamplesProps) => {
  const { isDark } = useTheme()
  const [dark, setDark] = useState(isDark)
  const many = ranges.length > 1
  return (
    <ControlDialog
      icon="eye"
      color={Theme.colors.examples}
      title={
        <div className="flex space end">
          <h2 className="mar-v-none">{title}</h2>
          <div className="options pad-r-none">
            <Checkbox
              text="Dark"
              checked={dark}
              onChange={setDark}
            />
          </div>
        </div>
      }
      {...props}
    >
      { close =>
        <>
          <div className={many ? 'grid-3 gap-4 stack-laptop' : ''}>
            { ranges.map(
              range =>
                <div
                  key={range.uri}
                  className={`examples ${dark ? 'dark' : 'light'}`}
                  style={rangeCSSItems(range, { uri: 'color' })}
                >
                  { many && <h2>{range.name}</h2> }
                  <AllExamples/>
                </div>
            )}
          </div>
          <OKFooter close={close}/>
        </>
      }
    </ControlDialog>
  )
}

export default Examples
