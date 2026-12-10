// Checks tools/build-site.py: which public directories it may replace, that a failed build keeps
// the previous files, and the data and Markdown pages it writes for the Ardo site. It runs on a
// copy of the repository.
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

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const SOURCES = [
  "README.md",
  "DESIGN.md",
  "products.json",
  "OFL.txt",
  "CinzelHellenic-Regular.woff2",
  "CinzelHellenic-Regular.ttf",
  "marks",
  "frame",
  "theme",
  "brands",
  "site/og-image.png",
  "site/build-photos.mjs",
  "site/app/assets/homepage",
  "storybook/design/photo-generation.jsonl",
  "storybook/design/photo-alternatives.jsonl",
  "tools/build-site.py",
]

let root
before(() => {
  root = mkdtempSync(join(tmpdir(), "kerameikos-site-"))
  for (const path of SOURCES) cpSync(join(REPO, path), join(root, path), { recursive: true })
  symlinkSync(join(REPO, "site", "node_modules"), join(root, "site", "node_modules"), "dir")
})
after(() => rmSync(root, { recursive: true, force: true }))

const build = (...args) =>
  spawnSync("python3", [join(root, "tools", "build-site.py"), ...args], { cwd: root, encoding: "utf8" })

/** Hidden entries beside the output: staging or backup directories left behind. */
const siblings = (dir) => readdirSync(dir).filter((name) => name.startsWith("."))

test("rebuilding public files it wrote removes obsolete ones and sets 0755 permissions", () => {
  const out = join(root, "out", "public")
  assert.equal(build(out).status, 0)
  assert.equal(statSync(out).mode & 0o777, 0o755)
  const obsoleteZip = join(out, "packages", "obsolete.zip")
  writeFileSync(obsoleteZip, "old")
  const result = build(out)
  assert.equal(result.status, 0, result.stderr)
  assert.ok(existsSync(join(out, "marks", "palamedes", "mark.svg")))
  assert.ok(!existsSync(obsoleteZip))
  assert.equal(statSync(out).mode & 0o777, 0o755)
  assert.deepEqual(siblings(join(root, "out")), [])
})

test("without an argument the files go to site/public, under the addresses the page uses", () => {
  const result = build()
  assert.equal(result.status, 0, result.stderr)
  const out = join(root, "site", "public")
  assert.ok(!existsSync(join(out, "marks", "palamedes", "hero.jpg")))
  assert.ok(existsSync(join(out, "marks", "palamedes", "photos", "alternatives", "standort.webp")))
  assert.ok(!existsSync(join(out, "marks", "palamedes", "photos", "alternatives", "standort.jpg")))
  for (const path of [
    ".kerameikos-site",
    "og-image.png",
    "homepage/hero-toepferviertel.webp",
    "homepage/idee-figur-bei-der-arbeit.webp",
    "favicon.ico",
    "icon.svg",
    "apple-touch-icon.png",
    "products.json",
    "theme/theme.css",
    "theme/tokens.css",
    "theme/components.css",
    "frame/ring-template.svg",
    "brands/sebastian-software.svg",
    "CinzelHellenic-Regular.woff2",
    "packages/palamedes.zip",
    "marks/talros/icons/github-avatar.png",
  ]) {
    assert.ok(existsSync(join(out, path)), path)
  }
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
  const out = join(root, "mixed", "public")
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
  assert.ok(existsSync(join(out, "products.json")))
  assert.ok(existsSync(join(out, ".kerameikos-site")))
})

test("a failed build keeps the previous files", () => {
  const out = join(root, "kept", "public")
  assert.equal(build(out).status, 0)
  const before = readFileSync(join(out, "products.json"), "utf8")
  const license = join(root, "OFL.txt")
  const text = readFileSync(license)
  rmSync(license)
  try {
    assert.notEqual(build(out).status, 0)
  } finally {
    writeFileSync(license, text)
  }
  assert.equal(readFileSync(join(out, "products.json"), "utf8"), before)
  assert.ok(existsSync(join(out, "packages", "palamedes.zip")))
  assert.deepEqual(siblings(join(root, "kept")), [])
})

test("a page that cannot be made stops the build before the public files are replaced", () => {
  const out = join(root, "guarded", "public")
  assert.equal(build(out).status, 0)
  const marker = join(out, "packages", "marker.zip")
  writeFileSync(marker, "still here")
  const readme = join(root, "README.md")
  const text = readFileSync(readme, "utf8")
  writeFileSync(readme, text.replace("## Placing a motif", "## Setting a motif"))
  try {
    const result = build(out)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /no section 'Placing a motif'/)
  } finally {
    writeFileSync(readme, text)
  }
  assert.ok(existsSync(marker))
})

/** The data and pages of a fresh build into the copy's site/app. */
function sources() {
  const result = build(join(root, "sources", "public"))
  assert.equal(result.status, 0, result.stderr)
  const app = join(root, "site", "app")
  return {
    app,
    family: JSON.parse(readFileSync(join(app, "generated", "family.json"), "utf8")),
    pages: JSON.parse(readFileSync(join(app, "generated", "pages.json"), "utf8")),
    public: join(root, "sources", "public"),
  }
}

test("the family data names every product with files that exist", () => {
  const { family, public: out } = sources()
  const products = JSON.parse(readFileSync(join(REPO, "products.json"), "utf8"))
  assert.deepEqual(
    family.products.map((product) => product.slug),
    Object.keys(products),
  )
  for (const product of family.products) {
    assert.ok(product.what.endsWith("."), product.slug)
    assert.equal(product.marks.length, 6, product.slug)
    assert.equal(product.lockups.length, 2, product.slug)
    for (const { file } of [...product.marks, ...product.lockups]) {
      assert.ok(existsSync(join(out, "marks", product.slug, file)), `${product.slug}/${file}`)
    }
    for (const { path } of product.rasters) {
      assert.ok(existsSync(join(out, "marks", product.slug, path)), `${product.slug}/${path}`)
    }
    assert.ok(existsSync(join(out, "packages", `${product.slug}.zip`)))
  }
})

test("the palette lists every token of the theme with both values and a use", () => {
  const { family } = sources()
  const tokens = JSON.parse(readFileSync(join(REPO, "theme", "tokens.json"), "utf8"))
  assert.deepEqual(
    family.palette.map((entry) => entry.name),
    Object.keys(tokens.light),
  )
  for (const entry of family.palette) {
    assert.equal(entry.light, tokens.light[entry.name])
    assert.equal(entry.dark, tokens.dark[entry.name] ?? tokens.light[entry.name])
    assert.ok(entry.use.length > 10, entry.name)
  }
})

test("every page has front matter, and no link still points into the repository", () => {
  const { app, pages, family, public: out } = sources()
  assert.ok(pages.includes("guide/style-guide.md"))
  assert.ok(pages.includes("guide/frame.md"))
  assert.ok(pages.includes("guide/theme.md"))
  assert.equal(pages.filter((page) => page.startsWith("marks/")).length, family.products.length + 1)
  for (const page of pages) {
    const text = readFileSync(join(app, "routes", page), "utf8")
    assert.match(text, /^---\ntitle: ".+"\ndescription: ".+"\n/, page)
    assert.doesNotMatch(text, /^colors:/m, page)
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      assert.match(target, /^(https?:\/\/|\/|#)/, `${page} links to ${target}`)
    }
  }
  for (const { slug } of family.products) {
    const text = readFileSync(join(app, "routes", "marks", `${slug}.md`), "utf8")
    const hero = join(out, "marks", slug, "hero.webp")
    if (existsSync(join(root, "marks", slug, "hero.jpg"))) {
      assert.match(text, new RegExp(`^markHero: "${slug}"$`, "m"), slug)
      assert.ok(existsSync(hero), `${slug} hero image`)
      assert.ok(!text.includes(`/marks/${slug}/mark-on-dark.svg`), `${slug} duplicate mark`)
    } else {
      assert.ok(text.includes(`/marks/${slug}/mark-on-dark.svg`), `${slug} standalone mark`)
    }
  }
  const tereon = readFileSync(join(app, "routes", "marks", "tereon.md"), "utf8")
  assert.match(tereon, /github\.com\/sebastian-software\/kerameikos\/blob\/main\/tools\/trace-mark\.py/)
  const style = readFileSync(join(app, "routes", "guide", "style-guide.md"), "utf8")
  assert.match(style, /\]\(\/guide\/frame\/\)/)
})

test("a page of a product that is gone is removed, and a page written by hand is kept", () => {
  const { app } = sources()
  const manifest = join(app, "generated", "pages.json")
  const gone = join(app, "routes", "marks", "gone.md")
  const own = join(app, "routes", "marks", "notes.md")
  writeFileSync(gone, "old")
  writeFileSync(own, "mine")
  writeFileSync(manifest, JSON.stringify([...JSON.parse(readFileSync(manifest, "utf8")), "marks/gone.md"]))
  sources()
  assert.ok(!existsSync(gone))
  assert.equal(readFileSync(own, "utf8"), "mine")
  rmSync(own)
})
