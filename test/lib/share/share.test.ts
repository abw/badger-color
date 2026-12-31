// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { findPalette, hashToPalette, isShareHash, paletteToHash } from '@/lib/share/index'
import { encode } from '@/lib/share/encode'
import { packPalette } from '@/lib/share/pack'
import { addPalette, newRange, parsePalette } from '@/lib/utils'
import type { Palette } from '@/lib/types'

const files   = readdirSync('config/palette').filter( file => file.endsWith('.json') )
const load    = (file: string) => parsePalette(JSON.parse(readFileSync(`config/palette/${file}`, 'utf8')))
const range   = newRange()
const palette = parsePalette({ name: 'Test', comment: 'A comment', ranges: { [range.uri]: range } })
const hashFor = async (data: unknown) => `#share=${await encode(data)}`

describe('shared links', () => {
  test.each(files)('should share %s', async file => {
    const original = load(file)
    const hash     = await paletteToHash(original)
    expect(isShareHash(hash)).toBe(true)
    expect(hash).toMatch(/^#share=[\w-]+$/)
    expect(hash.length).toBeLessThan(6000)
    expect(await hashToPalette(hash)).toEqual(original)
  })

  test('should keep names in any language, locks, aliases and greyscale', async () => {
    const original = parsePalette({
      name:   'Синий 青 🎨',
      source: 'https://example.com/',
      ranges: {
        a: { ...range, name: '青', uri: 'a', aliases: 'sky, océan', greyscale: true },
        b: { ...range, name: '赤', uri: 'b', stops: { ...range.stops, 50: { h: 1, s: 2, l: 3.5, locked: true } } },
      }
    })
    const shared = await hashToPalette(await paletteToHash(original))
    expect(shared).toEqual(original)
    expect(shared.ranges.a).toMatchObject({ aliases: 'sky, océan', greyscale: true })
    expect(shared.ranges.b.stops[50]).toMatchObject({ l: 3.5, locked: true })
  })

  test('should share a palette with no ranges', async () => {
    const original = parsePalette({ name: 'Empty', ranges: { } })
    expect(await hashToPalette(await paletteToHash(original))).toEqual(original)
  })

  test('should not accept an unsafe source', async () => {
    const data = packPalette(palette)
    data[4] = 'javascript:alert(1)'
    expect((await hashToPalette(await hashFor(data))).source).toBe('')
  })

  test('should reject a link that has been cut off anywhere', async () => {
    const hash = await paletteToHash(palette)
    for (let length = 7; length < hash.length - 1; length += 11) {
      await expect(hashToPalette(hash.slice(0, length))).rejects.toThrow('incomplete or damaged')
    }
  })

  test.each([
    ['another version',  [3, 'x'],                             'different version'],
    ['an object',        { name: 'x' },                        'palette data is invalid'],
    ['null',             null,                                 'palette data is invalid'],
    ['a bad range',      [2, 'x', 'x', '', '', [['Red']]],     'palette data is invalid'],
    ['missing stops',    [2, 'x', 'x', '', '', [['Red', 'red', '', 0, [], [], []]]], 'is not a number'],
    ['no name',          [2, '', 'x', '', '', []],             'has no name'],
    ['too much data',    'x'.repeat(3_000_000),                'incomplete or damaged'],
  ])('should reject %s', async (_, data, message) => {
    await expect(hashToPalette(await hashFor(data))).rejects.toThrow(message)
  })

  test('should not accept text which is not encoded', async () => {
    await expect(hashToPalette('#share=%%%')).rejects.toThrow('incomplete or damaged')
  })
})

describe('findPalette()', () => {
  const other: Palette = { ...palette, comment: 'Something else' }

  test('should find the same palette', () => {
    expect(findPalette(palette, { test: palette })).toBe(palette)
  })

  test('should find it with a new name', () => {
    const palettes = { test: other }
    const added    = addPalette(palette, palettes)
    expect(added.uri).toBe('test-1')
    expect(findPalette(palette, { ...palettes, [added.uri]: added })).toBe(added)
  })

  test('should not depend on the order of the ranges', () => {
    const red  = { ...range, uri: 'red' }
    const blue = { ...range, uri: 'blue' }
    const saved = { ...palette, ranges: { red, blue } }
    expect(findPalette({ ...palette, ranges: { blue, red } }, { test: saved })).toBe(saved)
  })

  test('should not find one that has been changed', () => {
    expect(findPalette(palette, { test: other })).toBeUndefined()
    expect(findPalette(palette, { other: { ...palette, name: 'Tester', uri: 'other' } })).toBeUndefined()
  })
})
