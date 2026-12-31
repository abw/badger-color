import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { newRange, parsePalette, parseRange } from '@/lib/utils'

const palettes = readdirSync('config/palette').filter( file => file.endsWith('.json') )
const range    = newRange()
const palette  = { name: 'Test', ranges: { 'range-1': range } }

describe('parsePalette()', () => {
  test.each(palettes)('should accept %s without changing its colors', file => {
    const data   = JSON.parse(readFileSync(`config/palette/${file}`, 'utf8'))
    const parsed = parsePalette(data)
    expect(Object.keys(parsed.ranges)).toEqual(Object.keys(data.ranges))
    for (const [uri, { stops, curves }] of Object.entries(parsed.ranges)) {
      for (const [n, { h, s, l }] of Object.entries(stops)) {
        expect({ h, s, l }).toMatchObject({
          h: data.ranges[uri].stops[n].h,
          s: data.ranges[uri].stops[n].s,
          l: data.ranges[uri].stops[n].l,
        })
      }
      expect(curves).toEqual(data.ranges[uri].curves)
    }
  })

  test('should give the same result when parsed again', () => {
    const parsed = parsePalette(palette)
    expect(parsePalette(JSON.parse(JSON.stringify(parsed)))).toEqual(parsed)
  })

  test('should only accept web links for the source', () => {
    const source = (source: string) => parsePalette({ ...palette, source }).source
    expect(source('https://example.com/')).toBe('https://example.com/')
    expect(source('javascript:alert(1)')).toBe('')
    expect(source('data:text/html,x')).toBe('')
  })

  test('should remove anything that is not recognised', () => {
    expect(parsePalette({ ...palette, other: 1 })).not.toHaveProperty('other')
  })

  test('should keep ranges with the same URI', () => {
    const { ranges } = parsePalette({
      name: 'Test',
      ranges: {
        a: { ...range, uri: undefined, name: '青' },
        b: { ...range, uri: '-', name: '赤' },
        c: { ...range, uri: '-', name: '緑' },
      }
    })
    expect(Object.values(ranges).map( range => range.name )).toEqual(['青', '赤', '緑'])
    expect(Object.entries(ranges).every( ([uri, range]) => range.uri === uri )).toBe(true)
  })

  test.each([
    ['null',            null,                                   'The palette is missing or invalid'],
    ['an array',        [],                                     'The palette is missing or invalid'],
    ['no name',         { ranges: { } },                        'The palette has no name'],
    ['no ranges',       { name: 'x' },                          'The list of ranges is missing or invalid'],
    ['an empty range',  { name: 'x', ranges: { a: { } } },      'The range has no name'],
  ])('should reject %s', (_, data, message) => {
    expect(() => parsePalette(data)).toThrow(message)
  })
})

describe('parseRange()', () => {
  test('should keep locks, aliases and greyscale', () => {
    const data = { ...range, aliases: 'sky', greyscale: true, stops: { ...range.stops, 50: { ...range.stops[50], locked: true } } }
    const parsed = parseRange(data)
    expect(parsed).toMatchObject({ aliases: 'sky', greyscale: true })
    expect(parsed.stops[50].locked).toBe(true)
    expect(parsed.stops[40]).not.toHaveProperty('locked')
  })

  test('should fill in missing 5s and curves', () => {
    const tens = Object.fromEntries(
      Object.entries(range.stops).filter( ([n]) => Number(n) % 10 === 0 )
    )
    const parsed = parseRange({ name: 'Tens', stops: tens })
    expect(Object.keys(parsed.stops)).toHaveLength(21)
    expect(parsed.curves.h.min).toBe(200)
  })

  test('should limit values', () => {
    const stops = { ...range.stops, 50: { h: 999, s: -1, l: 200 } }
    expect(parseRange({ ...range, stops }).stops[50]).toMatchObject({ h: 360, s: 0, l: 100 })
  })

  test('should explain what is wrong', () => {
    expect(() => parseRange({ ...range, stops: { ...range.stops, 50: undefined } }))
      .toThrow('The "Range #1" range stop 50 is missing or invalid')
    expect(() => parseRange({ ...range, stops: { ...range.stops, 50: { h: '1', s: 1, l: 1 } } }))
      .toThrow('The "Range #1" range stop 50 h is not a number')
  })
})
