import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import subsetFont from 'subset-font'

const root = fileURLToPath(new URL('..', import.meta.url))
const sourceDir = join(root, 'scripts', 'fonts')
const targetDir = join(root, 'src', 'assets', 'fonts')

const ascii = Array.from({ length: 95 }, (_, index) =>
  String.fromCharCode(32 + index)
).join('')
const extraPunctuation = '“”‘’–—…·→←↑↓×÷€£©®™°«»çÇ'
const spanish = 'áéíóúüñÁÉÍÓÚÜÑ¿¡'

function collectSourceText(): string {
  const files = readdirSync(join(root, 'src'), {
    recursive: true,
    encoding: 'utf8'
  }).filter((file) => /\.(ts|astro)$/.test(file))

  return files
    .map((file) => readFileSync(join(root, 'src', file), 'utf8'))
    .join('\n')
}

function uniqueChars(value: string): string {
  return [...new Set(value)].sort().join('')
}

const sourceText = collectSourceText()

const subsets: Record<string, string> = {
  // Inter Tight renders all UI and body copy: keep every glyph used in src.
  'inter-tight-latin.woff2': uniqueChars(
    `${sourceText + ascii}0123456789${extraPunctuation}`
  ),
  // Instrument Serif renders italic headings and user-typed questions.
  'instrument-serif-italic-latin.woff2': uniqueChars(
    `${ascii + spanish}·…“”‘’—–çÇ`
  ),
  // JetBrains Mono only renders the 01-07 folios.
  'jetbrains-mono-latin.woff2': '0123456789'
}

for (const [file, chars] of Object.entries(subsets)) {
  const original = readFileSync(join(sourceDir, file))
  const subset = await subsetFont(original, chars, { targetFormat: 'woff2' })
  writeFileSync(join(targetDir, file), subset)
  console.log(
    `${file}: ${original.length} -> ${subset.length} bytes (${chars.length} glyphs)`
  )
}
