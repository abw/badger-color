import { useState } from 'react'
import { Swatch } from '@/color/Swatch'
import { Swatches } from '@/color/Swatches'
import { useRange } from '@/palettes/useRange'
import EditSwatch from './EditSwatch'

type StopSwatchesProps = {
  clickToEdit: boolean    // edit a swatch when it's clicked, otherwise lock it
}

const StopSwatches = ({ clickToEdit }: StopSwatchesProps) => {
  const { range, toggleLock } = useRange()
  const [edit, setEdit] = useState<number>()

  const overlayIcon = (locked?: boolean) => {
    if (clickToEdit) {
      return 'pen'
    }
    return locked ? 'unlocked' : 'locked'
  }

  return (
    <>
      <Swatches>
        { n => {
          const { locked } = range.stops[n]
          return (
            <Swatch
              key={n}
              stop={n}
              color={range.stops[n]}
              className={locked ? 'locked' : 'unlocked'}
              overlayIcon={overlayIcon(locked)}
              onClick={() => clickToEdit ? setEdit(n) : toggleLock(n)}
              showLock
            />
          )
        }}
      </Swatches>
      { edit !== undefined &&
        <EditSwatch
          stop={edit}
          close={() => setEdit(undefined)}
        />
      }
    </>
  )
}

export default StopSwatches
