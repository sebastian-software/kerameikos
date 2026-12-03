// Checks tools/build-site.py: which output directories it may replace, that a failed build keeps
// the previous site, and the script that shows live metrics. It runs on a copy of the repository.
//
//   node --test tools/tests/
import { test, before, after } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import vm from "node:vm"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const SOURCES = [
  "README.md",
  "DESIGN.md",
  "site",
  "products.json",
  "OFL.txt",
  "CinzelHellenic-Regular.woff2",
  "CinzelHellenic-Regular.ttf",
  "marks",
  "frame",
  "theme",
  "brands",
  "tools/build-site.py",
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

test("rebuilding a site it wrote removes obsolete generated assets and sets 0755 permissions", () => {
  const out = join(root, "out", "site")
  assert.equal(build(out).status, 0)
  assert.equal(statSync(out).mode & 0o777, 0o755)
  const obsoleteZip = join(out, "packages", "obsolete.zip")
  writeFileSync(obsoleteZip, "old")
  const result = build(out)
  assert.equal(result.status, 0, result.stderr)
  assert.ok(existsSync(join(out, "index.html")))
  assert.ok(!existsSync(obsoleteZip))
  assert.equal(statSync(out).mode & 0o777, 0o755)
  assert.deepEqual(siblings(join(root, "out")), [])
})

test("a legacy _site written before the marker is upgraded and rebuilt", () => {
  const out = join(root, "_site")
  mkdirSync(join(out, "packages"), { recursive: true })
  writeFileSync(join(out, ".nojekyll"), "")
  writeFileSync(join(out, "index.html"), '<a href="https://github.com/sebastian-software/kerameikos">old</a>')
  writeFileSync(join(out, "packages", "obsolete.zip"), "old")
  const result = build()
  assert.equal(result.status, 0, result.stderr)
  assert.ok(!existsSync(join(out, "packages", "obsolete.zip")))
  assert.ok(existsSync(join(out, ".kerameikos-site")))
  assert.match(readFileSync(join(out, "index.html"), "utf8"), /<title>Kerameikos<\/title>/)
})

test("an existing directory with other files is refused and kept", () => {
  const out = join(root, "documents")
  mkdirSync(out)
  writeFileSync(join(out, "notes.txt"), "keep me")
  const result = build(out)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /refusing to overwrite non-empty directory/)
  assert.deepEqual(readdirSync(out), ["notes.txt"])
  assert.equal(readFileSync(join(out, "notes.txt"), "utf8"), "keep me")
})

test("a previously generated directory with an added user file is refused and kept", () => {
  const out = join(root, "mixed", "site")
  assert.equal(build(out).status, 0)
  writeFileSync(join(out, "notes.txt"), "keep me")
  const result = build(out)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /unexpected entries: notes\.txt/)
  assert.equal(readFileSync(join(out, "notes.txt"), "utf8"), "keep me")
})

test("a file or symlink in place of the output directory is refused and kept", () => {
  const fileOut = join(root, "file.txt")
  writeFileSync(fileOut, "keep me")
  assert.notEqual(build(fileOut).status, 0)
  assert.equal(readFileSync(fileOut, "utf8"), "keep me")

  const target = join(root, "link-target")
  mkdirSync(target)
  const linkOut = join(root, "site-link")
  symlinkSync(target, linkOut)
  const result = build(linkOut)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /refusing to overwrite non-directory destination/)
  assert.deepEqual(readdirSync(target), [])
})

test("an empty existing directory is used", () => {
  const out = join(root, "empty")
  mkdirSync(out)
  assert.equal(build(out).status, 0)
  assert.ok(existsSync(join(out, "index.html")))
  assert.ok(existsSync(join(out, ".kerameikos-site")))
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

/** The page of a fresh build. */
function page() {
  const out = join(root, "page")
  const result = build(out)
  assert.equal(result.status, 0, result.stderr)
  return readFileSync(join(out, "index.html"), "utf8")
}

test("the page has one main heading, no skipped level, and its landmarks", () => {
  const html = page()
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  assert.equal(levels.filter((level) => level === 1).length, 1)
  levels.reduce((previous, level) => {
    assert.ok(level <= previous + 1, `h${level} follows h${previous}`)
    return level
  }, 0)
  assert.equal(html.match(/<main[\s>]/g).length, 1)
  assert.match(html, /<nav class="family" aria-label="Products">/)
})

test("every file is one link, and every image it links exists", () => {
  const html = page()
  const tiles = [...html.matchAll(/<a class="tile [^"]*" href="([^"]+)" download/g)].map((m) => m[1])
  assert.equal(tiles.length, new Set(tiles).size)
  assert.ok(tiles.length >= 80)
  for (const src of new Set([...html.matchAll(/ src="([^"]+)"/g)].map((m) => m[1]))) {
    // The lockup specimen shows the HTML a product writes, with that product's own paths.
    if (!src.includes("/")) continue
    assert.ok(existsSync(join(root, "page", src)), `missing ${src}`)
  }
})

test("the palette lists every token of the theme with both values", () => {
  const html = page()
  const tokens = JSON.parse(readFileSync(join(REPO, "theme", "tokens.json"), "utf8"))
  for (const [name, light] of Object.entries(tokens.light)) {
    const row = html.match(new RegExp(`<tr><th scope="row"><code>--kr-${name}</code></th>(.*?)</tr>`))
    assert.ok(row, `no row for ${name}`)
    assert.ok(row[1].includes(light))
    assert.ok(row[1].includes(tokens.dark[name] ?? light))
  }
})

test("the page styles itself with tokens only and ships what a shared link shows", () => {
  const html = page()
  const style = html.match(/<style>([\s\S]*?)<\/style>/)[1]
  assert.deepEqual(style.match(/#[0-9a-fA-F]{3,8}\b/g), null)
  assert.match(html, /<meta property="og:image" content="https:\/\/kerameikos\.design\/og-image\.png">/)
  assert.ok(existsSync(join(root, "page", "og-image.png")))
  for (const name of ["theme.css", "tokens.css", "font.css", "components.css", "tailwind.css"]) {
    assert.ok(existsSync(join(root, "page", "theme", name)), name)
  }
})

/** Runs the page's metrics script against a made-up response and returns the rows. */
async function metrics(data, repos) {
  const out = join(root, "metrics")
  assert.equal(build(out).status, 0)
  const page = readFileSync(join(out, "index.html"), "utf8")
  const script = page.match(/<script>([\s\S]*?)<\/script>/)[1]
  const rows = repos.map((repo) => ({ dataset: { repo }, hidden: true, textContent: "" }))
  const context = vm.createContext({
    document: { querySelectorAll: () => rows },
    fetch: async () => ({ ok: true, json: async () => data }),
  })
  await vm.runInContext(script, context)
  return rows
}

test("unusable release dates hide neither their own figures nor later products", async () => {
  const rows = await metrics(
    {
      github: {
        "acme/broken": { release: { version: "1.0.0", publishedAt: "not a date" }, stars: 12 },
        "acme/null-date": { release: { version: "0.4.0", publishedAt: null }, stars: 7 },
        "acme/blank-date": { release: { version: "0.3.0", publishedAt: "   " }, stars: 3 },
        "acme/fine": { release: { version: "2.1.0", publishedAt: "2026-01-15T12:00:00Z" }, stars: 0 },
      },
      npm: {
        broken: { repo: "acme/broken", monthlyDownloads: 0 },
        fine: { repo: "acme/fine", monthlyDownloads: 1200 },
      },
      crates: { fine: { repo: "acme/fine", downloads30Days: { count: 0 } } },
    },
    ["acme/broken", "acme/null-date", "acme/blank-date", "acme/fine", "acme/absent"],
  )
  const [broken, nullDate, blankDate, fine, absent] = rows
  assert.equal(broken.textContent, "v1.0.0 · 12 stars · 0 npm downloads a month")
  assert.equal(broken.hidden, false)
  assert.equal(nullDate.textContent, "v0.4.0 · 7 stars")
  assert.equal(nullDate.hidden, false)
  assert.equal(blankDate.textContent, "v0.3.0 · 3 stars")
  assert.equal(blankDate.hidden, false)
  assert.equal(
    fine.textContent,
    "v2.1.0, Jan 15, 2026 · 0 stars · 1,200 npm downloads a month · 0 crate downloads in 30 days",
  )
  assert.equal(absent.hidden, true)
  assert.equal(absent.textContent, "")
})

test("downloads that are not measured are left out, not shown as zero", async () => {
  const rows = await metrics(
    {
      github: { "acme/one": { stars: 4 } },
      npm: { a: { repo: "acme/one", monthlyDownloads: 5 }, b: { repo: "acme/one", monthlyDownloads: null } },
      crates: { c: { repo: "acme/one", downloads30Days: null } },
    },
    ["acme/one"],
  )
  assert.equal(rows[0].textContent, "4 stars")
})

test("one star is not counted in the plural", async () => {
  const rows = await metrics({ github: { "acme/one": { stars: 1 } } }, ["acme/one"])
  assert.equal(rows[0].textContent, "1 star")
})

test("a response that is not an object leaves the rows hidden", async () => {
  const rows = await metrics(null, ["acme/one"])
  assert.equal(rows[0].hidden, true)
})
