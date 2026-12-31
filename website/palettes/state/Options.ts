import { useState } from 'react'

const defaultOptions = {
  names:      true,
  info:       false,
  blackWhite: false,
  show5s:     false,
  grey:       false,
  tooltips:   true,
}

export type Options = typeof defaultOptions
export type OptionName = keyof Options

export function useOptionsState() {
  const [options, setOptions] = useState(defaultOptions)
  const toggleOption = (name: OptionName) =>
    setOptions( options => ({ ...options, [name]: ! options[name] }) )

  return { options, toggleOption }
}
