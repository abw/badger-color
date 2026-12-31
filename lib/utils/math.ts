export const clamper = (min: number, max: number) => (n: number) =>
  Math.min(Math.max(n, min), max)

export const clamp100 = clamper(0, 100)
export const clamp360 = clamper(0, 360)
