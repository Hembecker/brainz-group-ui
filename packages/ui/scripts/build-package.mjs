// Monta o pacote publicado em packages/ui/dist:
//   1. tsc -p tsconfig.build.json: src/**/*.ts(x) -> dist/**/*.js + .d.ts;
//   2. copia os CSS de src/styles, com o @source apontando para os .js;
//   3. gera dist/package.json a partir do package.json do packages/ui, com o
//      "exports" apontando para os arquivos compilados (no monorepo ele aponta
//      para o código-fonte, e o npm não troca o "exports" na publicação).
// Publicar: npm publish ./dist (o workflow publicar-pacote.yml faz isso).
import { execFileSync } from "node:child_process"
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const dist = new URL("../dist/", import.meta.url)
const require = createRequire(import.meta.url)

rmSync(dist, { recursive: true, force: true })

execFileSync(
  process.execPath,
  [require.resolve("typescript/bin/tsc"), "-p", "tsconfig.build.json"],
  { cwd: root, stdio: "inherit" }
)

// Imports relativos com extensão (./brands -> ./brands.js): o tsc mantém o
// especificador como está, e o ESM do Node (SSR do Vite, por exemplo) não
// resolve um caminho relativo sem extensão. Os bundlers aceitam os dois.
const RELATIVE = /(from\s+|import\()(["'])(\.\.?\/[^"']+?)\2/g
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((item) =>
    item.isDirectory()
      ? walk(new URL(`${item.name}/`, dir))
      : [new URL(item.name, dir)]
  )
for (const file of walk(dist)) {
  if (!/\.(js|d\.ts)$/.test(file.pathname)) continue
  const text = readFileSync(file, "utf8")
  const fixed = text.replace(RELATIVE, (match, lead, quote, path) =>
    /\.(js|json|css)$/.test(path) ? match : `${lead}${quote}${path}.js${quote}`
  )
  if (fixed !== text) writeFileSync(file, fixed)
}

// CSS: o Tailwind do app lê as classes do pacote pelo @source do globals.css.
// No pacote publicado não há .ts(x), só .js.
const SOURCE_DEV = '@source "../**/*.{ts,tsx}";'
const SOURCE_DIST = '@source "../**/*.js";'
const globals = readFileSync(
  new URL("../src/styles/globals.css", import.meta.url),
  "utf8"
)
if (!globals.includes(SOURCE_DEV)) {
  throw new Error(`globals.css: a linha ${SOURCE_DEV} não foi encontrada.`)
}
mkdirSync(new URL("styles/", dist), { recursive: true })
for (const file of readdirSync(new URL("../src/styles/", import.meta.url))) {
  if (!file.endsWith(".css")) continue
  const text = readFileSync(
    new URL(`../src/styles/${file}`, import.meta.url),
    "utf8"
  )
  writeFileSync(
    new URL(`styles/${file}`, dist),
    file === "globals.css" ? text.replace(SOURCE_DEV, SOURCE_DIST) : text
  )
}

// package.json publicado.
const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8")
)
const entry = (folder) => ({
  types: `./${folder}/*.d.ts`,
  default: `./${folder}/*.js`,
})
const published = {
  name: pkg.name,
  version: pkg.version,
  description: pkg.description,
  license: pkg.license,
  repository: pkg.repository,
  publishConfig: pkg.publishConfig,
  type: "module",
  peerDependencies: pkg.peerDependencies,
  dependencies: pkg.dependencies,
  exports: {
    "./globals.css": "./styles/globals.css",
    "./components/*": entry("components"),
    "./blocks/*": entry("blocks"),
    "./brand/*": entry("brand"),
    "./hooks/*": entry("hooks"),
    "./lib/*": entry("lib"),
    "./package.json": "./package.json",
  },
}
writeFileSync(
  new URL("package.json", dist),
  JSON.stringify(published, null, 2) + "\n"
)

const readme = new URL("../README.md", import.meta.url)
if (existsSync(readme)) cpSync(readme, new URL("README.md", dist))

console.log(`Pacote ${pkg.name}@${pkg.version} montado em packages/ui/dist.`)
