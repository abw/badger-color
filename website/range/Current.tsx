import Theme from '@/site/Theme'
import { useRange } from '@/palettes/useRange'
import TooltipButton from '@/ui/TooltipButton'
import CurrentSwatches from './CurrentSwatches'
import { useUndoKeys } from './useUndoKeys'

const Current = () => {
  const { unsaved, undo, redo, canUndo, canRedo } = useRange()
  useUndoKeys({ undo, redo })
  return (
    <>
      <div className="flex space end mar-b-2">
        <h3>
          Current
          { unsaved && <span className="unsaved">Unsaved changes</span> }
        </h3>
        <div className="small flex gap-2">
          <TooltipButton
            text="Undo"
            iconLeft="undo"
            color={Theme.colors.undo}
            onClick={undo}
            tooltip={canUndo ? 'Undo the last change' : 'Nothing to undo'}
            disabled={! canUndo}
          />
          <TooltipButton
            text="Redo"
            iconLeft="redo"
            color={Theme.colors.undo}
            onClick={redo}
            tooltip={canRedo ? 'Redo the last change' : 'Nothing to redo'}
            disabled={! canRedo}
          />
        </div>
      </div>
      <CurrentSwatches/>
    </>
  )
}

export default Current
