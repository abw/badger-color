import { useEditor } from './Context'
import NumberInput from './NumberInput'

const CurveInputs = () => {
  const { curve, changeMin, changeMax, changeControl } = useEditor()
  const { min, max, minControl, maxControl } = curve
  return (
    <div className="curve-inputs grid-2 gap-2 stack-mobile small">
      <div className="grid-3 gap-2">
        <NumberInput
          label="Min"
          value={min}
          onChange={changeMin}
        />
        <NumberInput
          label="Ctrl X"
          value={minControl.x}
          onChange={x => changeControl('minControl', { ...minControl, x })}
        />
        <NumberInput
          label="Ctrl Y"
          value={minControl.y}
          onChange={y => changeControl('minControl', { ...minControl, y })}
        />
      </div>
      <div className="grid-3 gap-2">
        <NumberInput
          label="Ctrl X"
          value={maxControl.x}
          onChange={x => changeControl('maxControl', { ...maxControl, x })}
        />
        <NumberInput
          label="Ctrl Y"
          value={maxControl.y}
          onChange={y => changeControl('maxControl', { ...maxControl, y })}
        />
        <NumberInput
          label="Max"
          value={max}
          onChange={changeMax}
        />
      </div>
    </div>
  )
}

export default CurveInputs
