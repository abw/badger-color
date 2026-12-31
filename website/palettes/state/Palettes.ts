import { useEffect, useState } from 'react'
import {
  addPalette, copyPalette, loadPaletteApp, newPalette, PALETTE_APP, savePaletteApp
} from '@/lib/utils'
import { restoreBackup } from '@/lib/backup/index'
import type { Palette, Palettes } from '@/lib/types'

export type PaletteDetails = Pick<Palette, 'name' | 'uri' | 'comment' | 'source'>

export function usePalettesState() {
  const [palettes, setPalettes] = useState( () => loadPaletteApp().palettes )
  const [paletteURI, selectPalette] = useState<string>()
  const palette: Palette | undefined = paletteURI
    ? palettes[paletteURI]
    : undefined

  // Load any changes made in another browser tab, otherwise they would be lost
  // the next time that we save the palettes in this one
  useEffect(
    () => {
      const onStorage = ({ key }: StorageEvent) => {
        if (key === PALETTE_APP) {
          setPalettes(loadPaletteApp().palettes)
        }
      }
      window.addEventListener('storage', onStorage)
      return () => window.removeEventListener('storage', onStorage)
    },
    []
  )

  const savePalettes = (palettes: Palettes) => {
    setPalettes(palettes)
    savePaletteApp({ palettes })
  }

  const savePalette = (palette: Palette) => {
    savePalettes({ ...palettes, [palette.uri]: palette })
    return palette
  }

  const createPalette = () =>
    savePalette( newPalette(palettes) )

  const clonePalette = (palette: Palette) =>
    savePalette( copyPalette(palette, palettes) )

  const importPalette = (palette: Palette) =>
    savePalette( addPalette(palette, palettes) )

  const restorePalettes = (backup: Palette[]) =>
    savePalettes( restoreBackup(backup, palettes) )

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
    restorePalettes,
    editPalette,
    deletePalette
  }
}

export type PalettesState = ReturnType<typeof usePalettesState>
