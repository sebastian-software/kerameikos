// Checks the built overview page (site/build/client): its headings, its landmarks, that every
// product can be reached by its anchor, and what a shared link shows. Ardo itself checks every
// internal link during the build. Without a build the checks are skipped:
//
//   npm --prefix site run build && node --test tools/tests/
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const OUT = join(REPO, "site", "build", "client")
const built = existsSync(join(OUT, "index.html"))
const skip = built ? false : "site/build/client is missing; run `npm --prefix site run build` first"
const html = built ? readFileSync(join(OUT, "index.html"), "utf8") : ""
const products = JSON.parse(readFileSync(join(REPO, "products.json"), "utf8"))

test("the home page has one main heading and skips no level", { skip }, () => {
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  assert.equal(levels.filter((level) => level === 1).length, 1)
  levels.reduce((previous, level) => {
    assert.ok(level <= previous + 1, `h${level} follows h${previous}`)
    return level
  }, 0)
  assert.equal(html.match(/<main[\s>]/g).length, 1)
  assert.match(html, /<nav class="ks-frieze" aria-label="Products"/)
})

test("every product has its plate under its anchor, with each file as one link", { skip }, () => {
  for (const [slug, product] of Object.entries(products)) {
    assert.match(html, new RegExp(`<article class="ks-plate" id="${slug}"`), slug)
    assert.ok(html.includes(`href="/packages/${slug}.zip"`), `${slug} package`)
    assert.ok(html.includes(`>${product.name}</span>`), `${slug} name`)
  }
  const tiles = [...html.matchAll(/<a class="ks-tile [^"]*" href="([^"]+)"/g)].map((m) => m[1])
  assert.equal(tiles.length, new Set(tiles).size)
  assert.equal(tiles.length, Object.keys(products).length * 8)
  for (const tile of tiles) assert.ok(existsSync(join(OUT, tile)), tile)
})

test("a shared link shows the family's picture, and the icons are the family's own", { skip }, () => {
  assert.match(html, /<meta property="og:image" content="https:\/\/kerameikos\.design\/og-image\.png"/)
  for (const file of ["og-image.png", "favicon.ico", "icon.svg", "apple-touch-icon.png"]) {
    assert.ok(existsSync(join(OUT, file)), file)
  }
  const icon = readFileSync(join(OUT, "icon.svg"), "utf8")
  assert.match(icon, /aria-label="Palamedes"/)
})

test("the style guide, the frame rule, and every mark have their own page", { skip }, () => {
  for (const page of ["guide/style-guide", "guide/frame", "guide/theme", "marks", ...Object.keys(products).map((slug) => `marks/${slug}`)]) {
    assert.ok(existsSync(join(OUT, page, "index.html")), page)
  }
})
