import { useState } from 'react'
import {
  changeHistory, copyRange, endGroup, newHistory, newRange, redoHistory,
  sameEdits, sortRanges, startGroup, undoHistory
} from '@/lib/utils'
import type { History } from '@/lib/utils'
import type { Palette, Range, RangeEdits, Ranges } from '@/lib/types'
import type { PaletteDetails, PalettesState } from './Palettes'

export type RangeDetails = Pick<Range, 'name' | 'uri' | 'aliases' | 'greyscale'>

// The range which is open in the editor and the changes that have been made
type Working = {
  paletteURI: string
  rangeURI: string
  history: History<RangeEdits>
}

// `savedRange` is the range in the palette.  `range` is a working copy of it
// with changes to the stops and curves that haven't been saved.
export function useRangeState({ palette, savePalette, editPalette }: PalettesState) {
  const [working, setWorking] = useState<Working>()
  const savedRange: Range | undefined = working && working.paletteURI === palette?.uri
    ? palette.ranges[working.rangeURI]
    : undefined
  const range: Range | undefined = working && savedRange
    && { ...savedRange, ...working.history.present }
  const unsaved = Boolean(range && savedRange && ! sameEdits(range, savedRange))

  // Start with a new working copy, unless the range is already open
  const openRange = ({ uri, ranges }: Palette, rangeURI: string) =>
    setWorking(
      working => {
        if (working?.paletteURI === uri && working.rangeURI === rangeURI) {
          return working
        }
        const range = ranges[rangeURI]
        return range && {
          paletteURI: uri,
          rangeURI,
          history: newHistory({ stops: range.stops, curves: range.curves })
        }
      }
    )

  const closeRange = () =>
    setWorking(undefined)

  const updateHistory = (update: (history: History<RangeEdits>) => History<RangeEdits>) =>
    setWorking( working => working && ({ ...working, history: update(working.history) }) )

  // All changes to the stops and curves are made by calling this
  const changeRange = (change: (range: RangeEdits) => RangeEdits) =>
    updateHistory(
      history => {
        const changed = change(history.present)
        return sameEdits(changed, history.present)
          ? history
          : changeHistory(history, changed)
      }
    )

  const undo = () => updateHistory(undoHistory)
  const redo = () => updateHistory(redoHistory)

  // Changes between these are undone together.  The id is for whatever is
  // making the changes, e.g. a point being dragged.
  const startChanges = (id: string) =>
    updateHistory( history => startGroup(history, id) )
  const endChanges = (id: string) =>
    updateHistory( history => endGroup(history, id) )

  const saveRanges = (palette: Palette, ranges: Ranges) =>
    savePalette({ ...palette, ranges: sortRanges(ranges) })

  const saveRange = (palette: Palette, range: Range) => {
    saveRanges(palette, { ...palette.ranges, [range.uri]: range })
    return range
  }

  const createRange = (palette: Palette) =>
    saveRange(palette, newRange(palette.ranges))

  const importRange = (palette: Palette, range: Range) =>
    saveRange(palette, copyRange(range, palette.ranges))

  // This only saves the details, not any changes to the stops and curves. They
  // stay in the working copy, which has to follow the range to its new URI.
  const editRange = (palette: Palette, uri: string, details: RangeDetails) => {
    const { [uri]: saved, ...others } = palette.ranges
    const edited = { ...saved, ...details }
    saveRanges(palette, { ...others, [edited.uri]: edited })
    setWorking( working => working && ({ ...working, rangeURI: edited.uri }) )
    return edited
  }

  const deleteRange = (palette: Palette, range: Range) => {
    const { [range.uri]: _old, ...others } = palette.ranges
    saveRanges(palette, others)
  }

  return {
    range,
    savedRange,
    unsaved,
    openRange,
    closeRange,
    changeRange,
    undo,
    redo,
    canUndo: Boolean(working?.history.past.length),
    canRedo: Boolean(working?.history.future.length),
    startChanges,
    endChanges,
    saveRange,
    createRange,
    importRange,
    editRange,
    deleteRange,
    // the working copy also has to follow the palette to its new URI
    editPalette: (palette: Palette, details: PaletteDetails) => {
      setWorking( working => working && ({ ...working, paletteURI: details.uri }) )
      return editPalette(palette, details)
    }
  }
}

export type RangeState = ReturnType<typeof useRangeState>
