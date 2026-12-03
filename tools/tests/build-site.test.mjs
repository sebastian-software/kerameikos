// Checks tools/build-site.py: which output directories it may replace, that a failed build keeps
// the previous site, and the script that shows live metrics. It runs on a copy of the repository.
//
//   node --test tools/tests/
import { test, before, after } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import vm from "node:vm"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const SOURCES = [
  "README.md", "products.json", "OFL.txt", "CinzelHellenic-Regular.woff2", "CinzelHellenic-Regular.ttf",
  "marks", "frame", "theme", "brands", "tools/build-site.py",
]

let root
before(() => {
  root = mkdtempSync(join(tmpdir(), "kerameikos-site-"))
  for (const path of SOURCES) cpSync(join(REPO, path), join(root, path), { recursive: true })
})
after(() => rmSync(root, { recursive: true, force: true }))

const build = (...args) =>
  spawnSync("python3", [join(root, "tools", "build-site.py"), ...args], { cwd: root, encoding: "utf8" })

/** Hidden entries beside the output: staging or backup directories left behind. */
const siblings = (dir) => readdirSync(dir).filter((name) => name.startsWith("."))

/** Generated files of a product that has since left the family. */
function retire(out) {
  mkdirSync(join(out, "marks", "retired"), { recursive: true })
  writeFileSync(join(out, "marks", "retired", "mark.svg"), "<svg/>")
  writeFileSync(join(out, "packages", "retired.zip"), "old")
}

test("rebuilding a site it wrote removes obsolete generated files", () => {
  const out = join(root, "out", "site")
  assert.equal(build(out).status, 0)
  retire(out)
  const result = build(out)
  assert.equal(result.status, 0, result.stderr)
  assert.ok(existsSync(join(out, "index.html")))
  assert.ok(!existsSync(join(out, "marks", "retired")))
  assert.ok(!existsSync(join(out, "packages", "retired.zip")))
  assert.deepEqual(siblings(join(root, "out")), [])
})

test("a site from before the marker is regenerated", () => {
  const out = join(root, "_site")
  mkdirSync(join(out, "packages"), { recursive: true })
  writeFileSync(join(out, ".nojekyll"), "")
  writeFileSync(join(out, "index.html"), "generated from sebastian-software/kerameikos")
  retire(out)
  const result = build()
  assert.equal(result.status, 0, result.stderr)
  assert.ok(!existsSync(join(out, "marks", "retired")))
  assert.match(readFileSync(join(out, "index.html"), "utf8"), /<title>Kerameikos<\/title>/)
})

test("an existing directory with other files is refused and kept", () => {
  const out = join(root, "documents")
  mkdirSync(out)
  writeFileSync(join(out, "notes.txt"), "keep me")
  const result = build(out)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /refusing to overwrite non-empty directory not owned by build-site\.py/)
  assert.match(result.stderr, /unexpected entries: notes\.txt/)
  assert.deepEqual(readdirSync(out), ["notes.txt"])
  assert.equal(readFileSync(join(out, "notes.txt"), "utf8"), "keep me")
})

test("a site it wrote is refused once someone adds their own files to it", () => {
  const out = join(root, "shared")
  assert.equal(build(out).status, 0)
  writeFileSync(join(out, "notes.txt"), "keep me")
  const result = build(out)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /unexpected entries: notes\.txt/)
  assert.equal(readFileSync(join(out, "notes.txt"), "utf8"), "keep me")
})

test("a file in place of the output directory is refused and kept", () => {
  const out = join(root, "file.txt")
  writeFileSync(out, "keep me")
  assert.notEqual(build(out).status, 0)
  assert.equal(readFileSync(out, "utf8"), "keep me")
})

test("an empty existing directory is used", () => {
  const out = join(root, "empty")
  mkdirSync(out)
  assert.equal(build(out).status, 0)
  assert.ok(existsSync(join(out, "index.html")))
})

test("a failed build keeps the previous site", () => {
  const out = join(root, "kept", "site")
  assert.equal(build(out).status, 0)
  const before = readFileSync(join(out, "index.html"), "utf8")
  const license = join(root, "OFL.txt")
  const text = readFileSync(license)
  rmSync(license)
  try {
    assert.notEqual(build(out).status, 0)
  } finally {
    writeFileSync(license, text)
  }
  assert.equal(readFileSync(join(out, "index.html"), "utf8"), before)
  assert.ok(existsSync(join(out, "packages", "palamedes.zip")))
  assert.deepEqual(siblings(join(root, "kept")), [])
})

/** Runs the page's metrics script against a made-up response and returns the rows. */
async function metrics(data, repos) {
  const out = join(root, "metrics")
  assert.equal(build(out).status, 0)
  const page = readFileSync(join(out, "index.html"), "utf8")
  const script = page.match(/<script>([\s\S]*?)<\/script>/)[1]
  const rows = repos.map((repo) => ({ dataset: { repo }, hidden: true, textContent: "" }))
  const warnings = []
  const context = vm.createContext({
    document: { querySelectorAll: () => rows },
    fetch: async () => ({ ok: true, json: async () => data }),
    console: { warn: (...args) => warnings.push(args) },
  })
  await vm.runInContext(script, context)
  return { rows, warnings }
}

test("one unusable release date hides neither its own figures nor later products", async () => {
  const { rows } = await metrics(
    {
      github: {
        "acme/broken": { release: { version: "1.0.0", publishedAt: "not a date" }, stars: 12 },
        "acme/undated": { release: { version: "0.3.0" }, stars: 3 },
        "acme/fine": { release: { version: "2.1.0", publishedAt: "2026-01-15T12:00:00Z" }, stars: 0 },
      },
      npm: {
        broken: { repo: "acme/broken", monthlyDownloads: 0 },
        fine: { repo: "acme/fine", monthlyDownloads: 1200 },
      },
      crates: { fine: { repo: "acme/fine", downloads30Days: { count: 0 } } },
    },
    ["acme/broken", "acme/undated", "acme/fine", "acme/absent"],
  )
  const [broken, undated, fine, absent] = rows
  assert.equal(broken.textContent, "v1.0.0 · 12 stars · 0 npm downloads a month")
  assert.equal(broken.hidden, false)
  assert.equal(undated.textContent, "v0.3.0 · 3 stars")
  assert.equal(
    fine.textContent,
    "v2.1.0, Jan 15, 2026 · 0 stars · 1,200 npm downloads a month · 0 crate downloads in 30 days",
  )
  assert.equal(absent.hidden, true)
  assert.equal(absent.textContent, "")
})

test("downloads that are not measured are left out, not shown as zero", async () => {
  const { rows } = await metrics(
    {
      github: { "acme/one": { stars: 4 } },
      npm: { a: { repo: "acme/one", monthlyDownloads: 5 }, b: { repo: "acme/one", monthlyDownloads: null } },
      crates: { c: { repo: "acme/one", downloads30Days: null } },
    },
    ["acme/one"],
  )
  assert.equal(rows[0].textContent, "4 stars")
})

test("a response that is not an object leaves the rows hidden", async () => {
  const { rows } = await metrics(null, ["acme/one"])
  assert.equal(rows[0].hidden, true)
})
