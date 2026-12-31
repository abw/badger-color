import { expect, test } from 'vitest'
import { convertAllTailwindRangesToHSL } from '@/lib/import/tailwind'
import { convertColarColorsToTailwind } from '@/lib/import/colar'
import colors from '@/config/source/tailwind'
import tailwind from '@/config/palette/tailwind.json'
import colarColors from '@/config/source/colar.json'
import colar from '@/config/palette/colar.json'

test('should import the Tailwind colors', () => {
  expect(JSON.parse(JSON.stringify(convertAllTailwindRangesToHSL(colors))))
    .toEqual(tailwind.ranges)
})

test('should import the Colar colors', () => {
  const ranges = convertAllTailwindRangesToHSL(convertColarColorsToTailwind(colarColors))
  expect(JSON.parse(JSON.stringify(ranges))).toEqual(colar.ranges)
})
