// Builds the components in src/ into dist/: plain ES modules (no JSX, no Vanilla Extract at run
// time), one stylesheet per entry, the textures and the typeface beside them, and the types.
// dist/ is committed, so a site that installs this package by Git URL needs no build step and no
// Vanilla Extract plugin of its own. CI rebuilds it and fails when the committed copy differs.
//
//   node tools/build-ui.mjs
import { vanillaExtractPlugin } from "@vanilla-extract/esbuild-plugin"
import { build } from "esbuild"
import { spawnSync } from "node:child_process"
import { readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { identifiers } from "./ui-identifiers.mjs"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..")
const DIST = join(REPO, "dist")

rmSync(DIST, { recursive: true, force: true })

await build({
  absWorkingDir: REPO,
  entryPoints: { index: "src/index.ts", page: "src/page.css.ts" },
  outdir: "dist",
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  jsx: "automatic",
  external: ["react", "react/*", "react-dom", "react-dom/*"],
  loader: { ".jpg": "file", ".woff2": "file" },
  assetNames: "assets/[name]-[hash]",
  legalComments: "inline",
  logLevel: "warning",
  plugins: [vanillaExtractPlugin({ identifiers, runtime: false })],
})

// The page stylesheet's module is empty: page.css.ts only declares global styles.
rmSync(join(DIST, "page.js"))

// esbuild marks each Vanilla Extract module with its virtual path, which carries the whole source
// as base64. Keep the file name only.
for (const sheet of ["index.css", "page.css"]) {
  const path = join(DIST, sheet)
  const css = readFileSync(path, "utf8").replace(/\/\* vanilla-extract-css-ns:([^?]+)\.vanilla\.css\?source=[^*]*\*\//g, "/* $1 */")
  writeFileSync(path, css)
}

const tsc = spawnSync(process.execPath, [join(REPO, "node_modules/typescript/bin/tsc"), "-p", "tsconfig.lib.json"], {
  cwd: REPO,
  stdio: "inherit",
})
if (tsc.status !== 0) process.exit(tsc.status ?? 1)
