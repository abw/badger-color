import { useState } from 'react'
import { addPalette, copyPalette, loadPaletteApp, newPalette, savePaletteApp } from '@/lib/utils'
import type { Palette, Palettes } from '@/lib/types'

export type PaletteDetails = Pick<Palette, 'name' | 'uri' | 'comment' | 'source'>

export function usePalettesState() {
  const [palettes, setPalettes] = useState( () => loadPaletteApp().palettes )
  const [paletteURI, selectPalette] = useState<string>()
  const palette: Palette | undefined = paletteURI
    ? palettes[paletteURI]
    : undefined

  const savePalettes = (palettes: Palettes) => {
    setPalettes(palettes)
    savePaletteApp({ palettes })
  }

  const savePalette = (palette: Palette) => {
    savePalettes({ ...palettes, [palette.uri]: palette })
    selectPalette(palette.uri)
    return palette
  }

  const createPalette = () =>
    savePalette( newPalette(palettes) )

  const clonePalette = (palette: Palette) =>
    savePalette( copyPalette(palette, palettes) )

  const importPalette = (palette: Palette) =>
    savePalette( addPalette(palette, palettes) )

  // The URI can be changed so we remove the old one and add the new one
  const editPalette = (palette: Palette, details: PaletteDetails) => {
    const edited = { ...palette, ...details }
    const { [palette.uri]: _old, ...others } = palettes
    savePalettes({ ...others, [edited.uri]: edited })
    selectPalette(edited.uri)
    return edited
  }

  const deletePalette = (palette: Palette) => {
    const { [palette.uri]: _old, ...others } = palettes
    savePalettes(others)
  }

  return {
    palettes,
    palette,
    selectPalette,
    savePalette,
    createPalette,
    clonePalette,
    importPalette,
    editPalette,
    deletePalette
  }
}

export type PalettesState = ReturnType<typeof usePalettesState>
