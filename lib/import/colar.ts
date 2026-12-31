import type { TailwindColors } from './tailwind.ts'

// Map the colar color names to Tailwind format so we can use the existing
// Tailwind importing code to handle the rest
const mapstop: Record<string, number> = {
  0:  50,
  1:  100,
  2:  150,
  3:  200,
  4:  300,
  5:  400,
  6:  500,
  7:  600,
  8:  700,
  9:  800,
  10: 850,
  11: 900,
  12: 950,
}

export type ColarColor = {
  name: string      // e.g. "Red-5"
  color: string
}

export const convertColarColorsToTailwind = (colors: ColarColor[]) =>
  colors.reduce(
    (ranges: TailwindColors, { color, name }) => {
      const [hue, stop] = name.toLowerCase().split('-')
      const range = ranges[hue] ||= { }
      range[mapstop[stop]] = color
      return ranges
    },
    { }
  )
