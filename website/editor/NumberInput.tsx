import { useId } from 'react'
import { useEditor } from './Context'

type NumberInputProps = {
  label: string
  value: number
  onChange: (value: number) => void
}

const NumberInput = ({ label, value, onChange }: NumberInputProps) => {
  const id = useId()
  const { startChanges, endChanges } = useEditor()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        value={value}
        // undo everything that's typed in one go, not each digit
        onFocus={() => startChanges(id)}
        onBlur={() => endChanges(id)}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default NumberInput
