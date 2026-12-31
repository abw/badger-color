import { describe, expect, test } from 'vitest'
import { namesToAliases, nameToURI, newName } from '@/lib/utils'

describe('names', () => {
  test('should convert a name to a URI', () => {
    expect(nameToURI('Palette #1')).toBe('palette-1')
    expect(namesToAliases('Error, Bad!')).toBe('error- bad-')
  })

  test('should find the next free name', () => {
    expect(newName()).toBe('Palette #1')
    expect(newName({ 'palette-1': true })).toBe('Palette #2')
    expect(newName({ 'sky-3': true }, { prefix: 'Sky #3' })).toBe('Sky #4')
  })
})
