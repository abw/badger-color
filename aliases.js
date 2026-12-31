// These mirror the "paths" in tsconfig.json.  Keep the two in step.
import { fileURLToPath } from 'node:url'

const dir = path => fileURLToPath(new URL(path, import.meta.url))

export default {
  '@/lib':      dir('./lib'),
  '@/config':   dir('./config'),
  '@/color':    dir('./website/color'),
  '@/download': dir('./website/download'),
  '@/editor':   dir('./website/editor'),
  '@/examples': dir('./website/examples'),
  '@/help':     dir('./website/help'),
  '@/palette':  dir('./website/palette'),
  '@/palettes': dir('./website/palettes'),
  '@/range':    dir('./website/range'),
  '@/site':     dir('./website/site'),
  '@/snippets': dir('./website/snippets'),
  '@/standard': dir('./website/standard'),
  '@/svg':      dir('./website/svg'),
  '@/theme':    dir('./website/theme'),
  '@/ui':       dir('./website/ui'),
  '@/share':    dir('./website/share'),
  '@/upload':   dir('./website/upload'),
}
