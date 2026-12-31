import { useId } from 'react'

type NumberInputProps = {
  label: string
  value: number
  onChange: (value: number) => void
}

const NumberInput = ({ label, value, onChange }: NumberInputProps) => {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default NumberInput
