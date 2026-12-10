// Checks package.json: that every export points at a file, and that the package npm builds
// holds what the exports promise. It packs nothing; npm only lists the files.
//
//   node --test tools/tests/
import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const manifest = JSON.parse(readFileSync(join(REPO, "package.json"), "utf8"))

/** Every file path an export names, without the patterns. */
const targets = Object.values(manifest.exports)
  .flatMap((target) => (typeof target === "string" ? [target] : Object.values(target)))
  .filter((path) => !path.includes("*"))

test("every export points at a file", () => {
  for (const path of targets) assert.ok(existsSync(join(REPO, path)), path)
})

test("the package holds the exports, every mark with its icons, and no working files", () => {
  const result = spawnSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { cwd: REPO, encoding: "utf8" })
  assert.equal(result.status, 0, result.stderr)
  const packages = JSON.parse(result.stdout)
  const metadata = Array.isArray(packages) ? packages[0] : packages[manifest.name]
  const packed = new Set(metadata.files.map((file) => file.path))
  for (const path of targets) assert.ok(packed.has(path.replace(/^\.\//, "")), `${path} is not packed`)
  for (const product of Object.keys(JSON.parse(readFileSync(join(REPO, "products.json"), "utf8")))) {
    for (const file of ["mark.svg", "mark-small-on-dark.svg", "lockup.svg", "icons/favicon.ico", "png/mark.png"]) {
      assert.ok(packed.has(`marks/${product}/${file}`), `marks/${product}/${file} is not packed`)
    }
  }
  assert.ok(packed.has("brands/sebastian-software.svg"))
  const stray = [...packed].filter((path) => /drawing|\.py$|^tools\/|^frame\/|^site\//.test(path))
  assert.deepEqual(stray, [])
  const photos = [...packed].filter((path) => /^marks\/[^/]+\/(photos\/|hero\.)/.test(path))
  assert.deepEqual(photos, [])
})
