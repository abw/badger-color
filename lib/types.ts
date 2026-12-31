export type HSL = {
  h: number     // hue, 0 to 360
  s: number     // saturation, 0 to 100
  l: number     // lightness, 0 to 100
}

export type Stop = HSL & {
  hex?: string        // derived from h, s and l
  locked?: boolean    // don't change this stop when copying curves to stops
}

// Keyed by stop number: 0 (darkest) to 100 (lightest) in steps of 5
export type Stops = Record<number, Stop>

export type Point = {
  x: number
  y: number
}

export type Curve = {
  min: number
  max: number
  minControl: Point
  maxControl: Point
}

export type CurveName = 'h' | 's' | 'l'
export type Curves = Record<CurveName, Curve>

export type Range = {
  name: string
  uri: string
  stops: Stops
  curves: Curves
  hue?: number        // derived from stop 50, used for sorting
  aliases?: string
  greyscale?: boolean
}

// The parts of a range which are changed in the range editor
export type RangeEdits = Pick<Range, 'stops' | 'curves'>

export type Ranges = Record<string, Range>

export type Palette = {
  name: string
  uri: string
  comment?: string
  source?: string
  ranges: Ranges
}

export type Palettes = Record<string, Palette>
