import { useState } from 'react'
import { copyRange, newRange, sortRanges } from '@/lib/utils'
import type { Palette, Range, Ranges } from '@/lib/types'
import type { PalettesState } from './Palettes'

export type RangeDetails = Pick<Range, 'name' | 'uri' | 'aliases' | 'greyscale'>

// `range` is a working copy of a range which can be edited without affecting
// the palette.  `savedRange` is the one in the palette.
export function useRangeState({ palette, savePalette }: PalettesState) {
  const [range, setRange] = useState<Range>()
  const savedRange: Range | undefined = range && palette?.ranges[range.uri]

  const selectRange = (uri: string) =>
    setRange(palette?.ranges[uri])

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

  const editRange = (palette: Palette, range: Range, details: RangeDetails) => {
    const edited = { ...range, ...details }
    const { [range.uri]: _old, ...others } = palette.ranges
    saveRanges(palette, { ...others, [edited.uri]: edited })
    setRange(edited)
    return edited
  }

  const deleteRange = (palette: Palette, range: Range) => {
    const { [range.uri]: _old, ...others } = palette.ranges
    saveRanges(palette, others)
  }

  return {
    range,
    savedRange,
    setRange,
    selectRange,
    saveRange,
    createRange,
    importRange,
    editRange,
    deleteRange
  }
}

export type RangeState = ReturnType<typeof useRangeState>
