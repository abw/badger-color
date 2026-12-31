import { useEffect } from 'react'

type UndoKeysProps = {
  undo: () => void
  redo: () => void
}

// Text and number inputs have their own undo
const hasOwnUndo = (target: EventTarget | null) =>
  target instanceof Element
    && target.matches('input:not([type=checkbox], [type=radio]), textarea')

// Ctrl-Z or Cmd-Z to undo, with Shift to redo.  Ctrl-Y is also redo.
export function useUndoKeys({ undo, redo }: UndoKeysProps) {
  useEffect(
    () => {
      const onKeyDown = (event: KeyboardEvent) => {
        const { key, ctrlKey, metaKey, altKey, shiftKey, target } = event
        const action = {
          z: shiftKey ? redo : undo,
          y: ctrlKey ? redo : undefined
        }[key.toLowerCase()]

        if (
          action
          && (ctrlKey || metaKey)
          && ! altKey
          && ! hasOwnUndo(target)
          && ! document.querySelector('dialog[open]')
        ) {
          event.preventDefault()
          action()
        }
      }
      window.addEventListener('keydown', onKeyDown)
      return () => window.removeEventListener('keydown', onKeyDown)
    }
  )
}
