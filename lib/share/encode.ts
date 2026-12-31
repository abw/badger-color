// Convert data to and from compressed text which can be used in a URL
import { fail } from '@abw/badger-utils'

// Much larger than any real palette, which are less than 50Kb.  A short link
// could otherwise expand to use up all the memory.
const MAX_BYTES = 2_000_000

export async function encode(data: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(data))
  return toBase64URL(
    await transform(bytes, new CompressionStream('deflate-raw'))
  )
}

export async function decode(text: string): Promise<unknown> {
  const bytes = await transform(
    fromBase64URL(text),
    new DecompressionStream('deflate-raw')
  )
  return JSON.parse(new TextDecoder().decode(bytes))
}

async function transform(
  bytes: Uint8Array<ArrayBuffer>,
  { readable, writable }: CompressionStream | DecompressionStream
) {
  // Any error is also thrown by the reader, so ignore it here
  const writer = writable.getWriter()
  writer.write(bytes).catch( () => { } )
  writer.close().catch( () => { } )

  const reader = readable.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    size += value.length
    if (size > MAX_BYTES) {
      reader.cancel().catch( () => { } )
      fail('There is too much data')
    }
    chunks.push(value)
  }

  const output = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    output.set(chunk, offset)
    offset += chunk.length
  }
  return output
}

// Base 64, but with characters that don't have a special meaning in a URL
const toBase64URL = (bytes: Uint8Array) =>
  btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '')

const fromBase64URL = (text: string) =>
  Uint8Array.from(
    atob(text.replaceAll('-', '+').replaceAll('_', '/')),
    char => char.charCodeAt(0)
  )
