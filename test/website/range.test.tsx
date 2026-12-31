import { act, renderHook } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'
import { newRange, savePaletteApp } from '@/lib/utils'
import { PalettesProvider, usePalettes } from '@/palettes/Context'

const range   = newRange()
const palette = { name: 'Test', uri: 'test', ranges: { [range.uri]: range } }

// Open a range and change stop 50
function start() {
  const { result } = renderHook(usePalettes, { wrapper: PalettesProvider })
  act( () => result.current.selectPalette('test') )
  act( () => result.current.openRange(result.current.palette!, range.uri) )
  act( () => result.current.setStopItem(50, 's', 5) )
  return result
}

beforeEach( () => {
  localStorage.clear()
  savePaletteApp({ palettes: { test: palette } })
})

test('should keep changes separate until they are saved', () => {
  const app = start()
  expect(app.current.unsaved).toBe(true)
  expect(app.current.savedRange!.stops[50].s).toBe(70)
  act( () => { app.current.saveRange(app.current.palette!, app.current.range!) } )
  expect(app.current.unsaved).toBe(false)
  expect(app.current.savedRange!.stops[50].s).toBe(5)
})

test('should not save changes when a range or palette is renamed', () => {
  const app = start()
  act( () => { app.current.editRange(app.current.palette!, range.uri, { name: 'Sea', uri: 'sea' }) } )
  act( () => { app.current.editPalette(app.current.palette!, { name: 'New', uri: 'new' }) } )
  expect(app.current.palettes.new.ranges.sea.stops[50].s).toBe(70)
  expect(app.current.range).toMatchObject({ name: 'Sea', uri: 'sea' })
  expect(app.current.range!.stops[50].s).toBe(5)
  expect(app.current.unsaved).toBe(true)
})

test('should undo and redo', () => {
  const app = start()
  act( () => app.current.undo() )
  expect(app.current.unsaved).toBe(false)
  expect(app.current.canUndo).toBe(false)
  act( () => app.current.redo() )
  expect(app.current.range!.stops[50].s).toBe(5)
})
