// Prompt the user to save some text or other data as a file
export function download(data: string | Blob, filename: string) {
  const blob = data instanceof Blob
    ? data
    : new Blob([data])
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.style.display = 'none'
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export const toJSON = (data: unknown) =>
  JSON.stringify(data, null, 2)
