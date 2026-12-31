import { expect, test } from 'vitest'
import { createBackup, missingPalettes, parseBackup, restoreBackup } from '@/lib/backup/index'
import { newRange, parsePalette } from '@/lib/utils'
import type { Palettes } from '@/lib/types'

const range    = newRange()
const make     = (name: string, comment = '') =>
  parsePalette({ name, comment, ranges: { [range.uri]: range } })
const palettes: Palettes = { sky: make('Sky'), sea: make('Sea') }
const load     = (palettes: Palettes) =>
  parseBackup(JSON.parse(JSON.stringify(createBackup(palettes))))

test('should restore everything in an empty browser', () => {
  expect(restoreBackup(load(palettes), { })).toEqual(palettes)
})

test('should keep copies which only have a different name', () => {
  const copies = { 'sky-1': make('Sky #1'), 'sky-2': make('Sky #2') }
  expect(restoreBackup(load(copies), { })).toEqual(copies)
})

test('should not add palettes that are already there', () => {
  expect(missingPalettes(load(palettes), palettes)).toEqual([])
  expect(restoreBackup(load(palettes), palettes)).toEqual(palettes)
})

test('should not replace a palette which has changed', () => {
  const changed  = { ...palettes, sky: make('Sky', 'Changed') }
  const restored = restoreBackup(load(palettes), changed)
  expect(restored.sky).toEqual(changed.sky)
  expect(restored['sky-1']).toEqual({ ...palettes.sky, name: 'Sky #1', uri: 'sky-1' })
  expect(restoreBackup(load(palettes), restored)).toEqual(restored)
})

test('should explain what is wrong', () => {
  expect(() => parseBackup(palettes.sky)).toThrow('It is not a backup')
  expect(() => parseBackup({ ...createBackup({ }), version: 9 })).toThrow('different version')
  expect(() => parseBackup({ ...createBackup({ }), palettes: { sky: { } } }))
    .toThrow('Palette "sky": The palette has no name')
})
