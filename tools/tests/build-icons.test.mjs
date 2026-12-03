// Checks how tools/build-icons.mjs picks its products. It runs a copy of the script against
// made-up marks and a stand-in for Playwright, so nothing in the repository is rendered or written.
//
//   node --test tools/tests/
import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const TOOLS = join(dirname(fileURLToPath(import.meta.url)), "..")
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 10"></svg>'
const FILES = ["mark", "mark-on-dark", "mark-small", "mark-small-on-dark", "lockup", "lockup-on-dark"]

// Renders nothing: every screenshot is the same few bytes.
const PLAYWRIGHT = `
const page = {
  setViewportSize: async () => {},
  setContent: async () => {},
  screenshot: async () => Buffer.from("png"),
}
exports.chromium = { launch: async () => ({ newPage: async () => page, close: async () => {} }) }
`

/** A repository with two products and a folder without a small mark, plus the stand-in. */
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "kerameikos-icons-"))
  mkdirSync(join(root, "tools"))
  cpSync(join(TOOLS, "build-icons.mjs"), join(root, "tools", "build-icons.mjs"))
  for (const product of ["alpha", "beta"]) {
    mkdirSync(join(root, "marks", product), { recursive: true })
    for (const name of FILES) writeFileSync(join(root, "marks", product, `${name}.svg`), SVG)
  }
  mkdirSync(join(root, "marks", "drafts"))
  mkdirSync(join(root, "modules", "playwright"), { recursive: true })
  writeFileSync(join(root, "modules", "playwright", "index.js"), PLAYWRIGHT)
  return root
}

function run(root, ...products) {
  return spawnSync(process.execPath, [join(root, "tools", "build-icons.mjs"), ...products], {
    env: { ...process.env, NODE_PATH: join(root, "modules") },
    encoding: "utf8",
  })
}

const rendered = (root, product) => existsSync(join(root, "marks", product, "icons", "favicon.ico"))

test("renders every product without arguments", (t) => {
  const root = fixture()
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const result = run(root)
  assert.equal(result.status, 0, result.stderr)
  assert.ok(rendered(root, "alpha"))
  assert.ok(rendered(root, "beta"))
  assert.ok(!existsSync(join(root, "marks", "drafts", "icons")))
})

test("renders only the products named", (t) => {
  const root = fixture()
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const result = run(root, "beta")
  assert.equal(result.status, 0, result.stderr)
  assert.ok(!rendered(root, "alpha"))
  assert.ok(rendered(root, "beta"))
})

test("an unknown name among known ones fails before anything is written", (t) => {
  const root = fixture()
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const result = run(root, "alpha", "betta", "drafts")
  assert.equal(result.status, 1)
  assert.match(result.stderr, /unknown products: betta, drafts/)
  assert.match(result.stderr, /available: alpha, beta/)
  assert.equal(result.stdout, "")
  assert.deepEqual(readdirSync(join(root, "marks", "alpha")).sort(), FILES.map((f) => `${f}.svg`).sort())
})

test("an unknown name fails even where Playwright is missing", (t) => {
  const root = fixture()
  t.after(() => rmSync(root, { recursive: true, force: true }))
  rmSync(join(root, "modules"), { recursive: true })
  const result = run(root, "gamma")
  assert.equal(result.status, 1)
  assert.match(result.stderr, /unknown product: gamma/)
  assert.match(result.stderr, /available: alpha, beta/)
  assert.doesNotMatch(result.stderr, /playwright/i)
})
