// Checks tools/build-theme.py: that theme/ is up to date, that every scheme declares the same
// tokens, and that the classes use only tokens that exist. It writes nothing.
//
//   node --test tools/tests/
import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const read = (name) => readFileSync(join(REPO, "theme", name), "utf8")
const declared = (css) => new Set([...css.matchAll(/(--kr-[a-z0-9-]+)\s*:/g)].map((m) => m[1]))

test("theme/ matches DESIGN.md and tools/components.css", () => {
  const result = spawnSync("python3", [join(REPO, "tools", "build-theme.py"), "--check"], { encoding: "utf8" })
  assert.equal(result.status, 0, result.stderr)
})

test("light, dark, and both scheme classes declare the same tokens", () => {
  const blocks = [...read("tokens.css").matchAll(/([^{}]+)\{([^{}]*color-scheme:[^{}]*)\}/g)]
  assert.equal(blocks.length, 3)
  const [light, ...others] = blocks.map(([, , body]) => [...declared(body)].sort())
  assert.ok(light.length > 13)
  for (const other of others) assert.deepEqual(other, light)
  const selectors = blocks.map(([, selector]) => selector).join(" ")
  assert.match(selectors, /\.kr-light/)
  assert.match(selectors, /\.kr-dark/)
})

test("the classes and the Tailwind theme use only tokens that exist", () => {
  const known = declared(read("tokens.css"))
  // Set by the page that uses a class, with a default in the class.
  const local = new Set(["--kr-lockup-mark", "--kr-grid-columns", "--kr-grid-min"])
  for (const file of ["components.css", "tailwind.css"]) {
    for (const [, name] of read(file).matchAll(/var\((--kr-[a-z0-9-]+)/g)) {
      assert.ok(known.has(name) || local.has(name), `${file} uses ${name}, which tokens.css does not declare`)
    }
  }
})

test("theme.css is the three parts in one file", () => {
  const whole = read("theme.css")
  for (const part of ["tokens.css", "font.css", "components.css"]) assert.ok(whole.includes(read(part)), part)
})

test("the font file the stylesheet points at is in the package", () => {
  const [, url] = read("font.css").match(/url\("([^"]+)"\)/)
  const manifest = JSON.parse(readFileSync(join(REPO, "package.json"), "utf8"))
  assert.equal(url, "../CinzelHellenic-Regular.woff2")
  assert.ok(manifest.files.includes("CinzelHellenic-Regular.woff2"))
})

test("Cinzel Hellenic is never shown in a bold the browser imitates", () => {
  // The one regular file covers every weight, so a bold request shows the regular cut.
  assert.match(read("font.css"), /font-weight: 100 900;/)
  const ardo = read("ardo.css")
  assert.match(ardo, /:where\(h1, h2, h3, h4, h5, h6\) \{\n  font-weight: 400;\n  letter-spacing: normal;\n\}/)
  assert.doesNotMatch(ardo, /@layer/)
})
