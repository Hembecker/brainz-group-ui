// Mantém src/styles/shadcn-tailwind.css igual ao shadcn/tailwind.css do
// node_modules (veja o comentário do topo daquele arquivo).
//   node scripts/shadcn-css.mjs check  -> falha se a cópia estiver diferente
//   node scripts/shadcn-css.mjs sync   -> reescreve a cópia, mantendo o cabeçalho
import { readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"

const MARKER =
  "/* --- shadcn/tailwind.css (sem alterações daqui para baixo) --- */\n"
const require = createRequire(import.meta.url)
const cssPath = require.resolve("shadcn/tailwind.css") // <pacote>/dist/tailwind.css
const source = readFileSync(cssPath, "utf8")
// O "exports" do shadcn não expõe o package.json: sobe de dist/ até a raiz.
const { version } = JSON.parse(
  readFileSync(join(dirname(cssPath), "..", "package.json"), "utf8")
)
const target = new URL("../src/styles/shadcn-tailwind.css", import.meta.url)
const current = readFileSync(target, "utf8")
const index = current.indexOf(MARKER)
if (index === -1) {
  console.error("shadcn-tailwind.css: marcador do cabeçalho não encontrado.")
  process.exit(1)
}
const header = current.slice(0, index + MARKER.length)

if (process.argv[2] === "sync") {
  const updated = header.replace(
    /pacote `shadcn` [\d.]+/,
    `pacote \`shadcn\` ${version}`
  )
  writeFileSync(target, updated + source)
  console.log(`shadcn-tailwind.css atualizado (shadcn ${version}).`)
} else if (current.slice(index + MARKER.length) !== source) {
  console.error(
    `shadcn-tailwind.css difere do shadcn/tailwind.css do shadcn ${version}. ` +
      "Rode: npm run sync:shadcn-css -w @hembecker/brainz-group-ui"
  )
  process.exit(1)
} else if (!header.includes(`\`shadcn\` ${version}`)) {
  console.error(
    `O conteúdo bate, mas o cabeçalho não cita o shadcn ${version}. Rode o sync.`
  )
  process.exit(1)
} else {
  console.log(`shadcn-tailwind.css igual ao do shadcn ${version}.`)
}
