type Existing = Record<string, unknown>   // keyed by URI

export const nameToURI = (name: string) =>
  name.replaceAll(/\W+/g, '-').toLowerCase()

export const namesToAliases = (name: string) =>
  name.replaceAll(/[^\w\s]+/g, '-').toLowerCase()

export function newName(
  existing: Existing = { },
  { prefix = 'Palette' }: { prefix?: string } = { }
) {
  let n = 1

  // handle the case where we've got an existing name like 'Palette #3'
  // and we want to create 'Palette #4' instead of 'Palette #3 #1'
  const match = prefix.match(/^(.+?)\s*#(\d+)$/)
  if (match) {
    prefix = match[1]
    n = parseInt(match[2])
  }
  while (existing[nameToURI(`${prefix} #${n}`)]) {
    n++
  }
  return `${prefix} #${n}`
}

// Use a name as it is, unless there's already something with the same URI
export const availableName = (name: string, existing: Existing = { }) =>
  existing[nameToURI(name)]
    ? newName(existing, { prefix: name })
    : name
