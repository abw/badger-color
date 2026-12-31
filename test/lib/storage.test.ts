import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import {
  loadPaletteApp, newRange, PALETTE_APP, PALETTE_APP_BACKUP, savePaletteApp
} from '@/lib/utils'

const { stops, curves } = newRange()

// Data saved by the first version of the app, before it had URIs or hexes
const old = {
  name: 'Old',
  ranges: {
    sky: {
      name: 'Sky',
      curves,
      stops: Object.fromEntries(
        Object.entries(stops).map( ([n, { h, s, l }]) => [n, { h, s, l }] )
      )
    }
  }
}
const save = (text: string) => localStorage.setItem(PALETTE_APP, text)

beforeEach( () => localStorage.clear() )
afterEach( () => vi.restoreAllMocks() )

test('should have no palettes to start with', () => {
  expect(loadPaletteApp()).toEqual({ palettes: { } })
})

test('should load palettes saved by earlier versions', () => {
  save(JSON.stringify({ palettes: { old } }))
  expect(loadPaletteApp().palettes.old).toMatchObject({
    name: 'Old',
    uri:  'old',
    ranges: { sky: { uri: 'sky', hue: 200, stops } }
  })
  expect(localStorage.getItem(PALETTE_APP_BACKUP)).toBeNull()
})

test('should load what was saved', () => {
  save(JSON.stringify({ palettes: { old } }))
  const app = loadPaletteApp()
  savePaletteApp(app)
  expect(loadPaletteApp()).toEqual(app)
})

test('should back up data that is not valid', () => {
  const error = vi.spyOn(console, 'error').mockReturnValue()
  save('{ broken')
  expect(loadPaletteApp()).toEqual({ palettes: { } })
  expect(localStorage.getItem(PALETTE_APP_BACKUP)).toBe('{ broken')
  expect(error).toHaveBeenCalledOnce()
})

test('should load the good palettes if one is broken', () => {
  vi.spyOn(console, 'error').mockReturnValue()
  const text = JSON.stringify({
    palettes: { bad: { name: 'Bad', ranges: { x: { } } }, old }
  })
  save(text)
  expect(Object.keys(loadPaletteApp().palettes)).toEqual(['old'])
  expect(localStorage.getItem(PALETTE_APP_BACKUP)).toBe(text)
})
