import { useCallback } from 'react'
import { useBeforeUnload, useBlocker } from 'react-router-dom'
import { Button, Modal } from '@abw/badger-react-ui'
import { useRange } from '@/palettes/useRange'
import { isWithoutAsking } from '@/site/navigation'
import Theme from '@/site/Theme'

// Ask what to do with any unsaved changes before leaving the range editor
const UnsavedChanges = () => {
  const { palette, range, saveRange, unsaved } = useRange()

  const blocker = useBlocker(
    ({ currentLocation, nextLocation, historyAction }) =>
      unsaved
        && currentLocation.pathname !== nextLocation.pathname
        // the state is also there when going back to a page, so ignore it then
        && (historyAction === 'POP' || ! isWithoutAsking(nextLocation))
  )

  // The browser has its own dialog for closing or reloading the page
  useBeforeUnload(
    useCallback(
      event => {
        if (unsaved) {
          event.preventDefault()
        }
      },
      [unsaved]
    )
  )

  if (blocker.state !== 'blocked') {
    return null
  }

  const save = () => {
    saveRange(palette, range)
    blocker.proceed()
  }

  return (
    <Modal open={true} close={blocker.reset} className="max-width-40rem">
      <header>
        <h2 className="mar-v-none">Unsaved Changes</h2>
      </header>
      <p>
        You have changed the <b>{range.name}</b> range but you haven&apos;t
        saved it.
      </p>
      <footer className="flex space mar-t-8">
        <Button
          color={Theme.colors.cancel}
          text="Keep Editing"
          onClick={blocker.reset}
          outline
        />
        <div className="flex gap-2">
          <Button
            color={Theme.colors.delete}
            text="Discard"
            iconRight="trash"
            onClick={() => blocker.proceed()}
          />
          <Button
            color={Theme.colors.save}
            text="Save"
            iconRight="check"
            onClick={save}
          />
        </div>
      </footer>
    </Modal>
  )
}

export default UnsavedChanges
