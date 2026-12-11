// Checks the built overview page (site/build/client): its headings, its landmarks, that every
// product can be reached by its anchor, and what a shared link shows. Ardo itself checks every
// internal link during the build. Without a build the checks are skipped:
//
//   npm run build && npm test
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const OUT = join(REPO, "site", "build", "client")
const built = existsSync(join(OUT, "index.html"))
const skip = built ? false : "site/build/client is missing; run `npm run build` first"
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

test("every product has its plate under its anchor, with each file as a download", { skip }, () => {
  for (const [slug, product] of Object.entries(products)) {
    assert.match(html, new RegExp(`<article class="ks-plate" id="${slug}"`), slug)
    assert.ok(html.includes(`href="/packages/${slug}.zip"`), `${slug} package`)
    assert.ok(html.includes(`>${product.name}</span>`), `${slug} name`)
  }
  // The tiles show the versions for paper; the ones for dark grounds look the same there.
  const tiles = [...html.matchAll(/<a class="ks-tile ([^"]*)" href="([^"]+)"/g)]
  assert.equal(tiles.length, Object.keys(products).length * 5)
  assert.equal(new Set(tiles.map((m) => m[2])).size, tiles.length)
  for (const [, classes, href] of tiles) {
    assert.match(classes, /\bkr-light\b/, href)
    assert.doesNotMatch(href, /on-dark/, href)
  }
  const downloads = new Set([...html.matchAll(/href="(\/marks\/[^"]+)" download/g)].map((m) => m[1]))
  for (const slug of Object.keys(products)) {
    for (const file of ["mark", "mark-on-dark", "mark-mono", "mark-small", "mark-small-on-dark", "mark-small-mono", "lockup", "lockup-on-dark"]) {
      const path = `/marks/${slug}/${file}.svg`
      assert.ok(downloads.has(path), `${path} is not offered`)
      assert.ok(existsSync(join(OUT, path)), path)
    }
  }
})

test("a shared link shows the family's picture, and the icons are the family's own", { skip }, () => {
  assert.match(html, /<meta property="og:image" content="https:\/\/kerameikos\.design\/og-image\.png"/)
  for (const file of ["og-image.png", "favicon.ico", "icon.svg", "apple-touch-icon.png"]) {
    assert.ok(existsSync(join(OUT, file)), file)
  }
  const icon = readFileSync(join(OUT, "icon.svg"), "utf8")
  assert.match(icon, /aria-label="Palamedes"/)
})

// The style guide's chapters, in their sidebar order. Orders 8 and 9 are kept for chapters to come.
const CHAPTERS = [
  "style-guide",
  "marks-and-lockups",
  "frame",
  "color",
  "typography",
  "layout",
  "photography",
  "voice",
  "accessibility",
  "theme",
]

test("every chapter of the style guide and every mark has its own page", { skip }, () => {
  for (const page of [...CHAPTERS.map((chapter) => `guide/${chapter}`), "marks", ...Object.keys(products).map((slug) => `marks/${slug}`)]) {
    assert.ok(existsSync(join(OUT, page, "index.html")), page)
  }
})

test("the sidebar lists the style guide's chapters in their order", { skip }, () => {
  const html = readFileSync(join(OUT, "guide", "style-guide", "index.html"), "utf8")
  const page = html.slice(html.indexOf('<aside class="ardo-sidebar'), html.indexOf("</aside>"))
  const positions = CHAPTERS.map((chapter) => page.indexOf(`href="/guide/${chapter}/"`))
  for (const [index, position] of positions.entries()) assert.ok(position >= 0, CHAPTERS[index])
  assert.deepEqual([...positions].sort((a, b) => a - b), positions)
})

test("the mark pages embed their photographs and link to their full-size files", { skip }, () => {
  const captions = JSON.parse(readFileSync(join(REPO, "marks", "photography.json"), "utf8"))
  for (const [slug, photos] of Object.entries(captions)) {
    const page = readFileSync(join(OUT, "marks", slug, "index.html"), "utf8")
    assert.match(page, /<h2 id="photography">Photography<\/h2>/, slug)
    assert.ok(page.includes('class="ks-mark-photos"'), slug)
    for (const role of Object.keys(photos)) {
      const path = `/marks/${slug}/photos/${role}.webp`
      assert.ok(page.includes(`href="${path}"`), path)
      assert.ok(page.includes(`src="${path}"`), path)
      assert.ok(existsSync(join(OUT, path)), path)
    }
    if (existsSync(join(REPO, "marks", slug, "hero.jpg"))) {
      assert.ok(page.includes(`href="/marks/${slug}/hero.webp"`), slug)
    }
  }
})


test("each mark has a second gallery with its five alternate views", { skip }, () => {
  const galleries = JSON.parse(readFileSync(join(REPO, "marks", "alternative-photography.json"), "utf8"))
  for (const slug of Object.keys(products)) {
    const page = readFileSync(join(OUT, "marks", slug, "index.html"), "utf8")
    const section = page.indexOf('<h2 id="more-perspectives">')
    assert.ok(section > page.indexOf('<h2 id="the-mark">') && section > page.indexOf('<h2 id="photography">'), slug)
    const gallery = page.slice(section)
    assert.equal((gallery.match(/<img [^>]+\/photos\/alternatives\//g) ?? []).length, 5, slug)
    for (const role of Object.keys(galleries[slug])) {
      const file = `/marks/${slug}/photos/alternatives/${role}.webp`
      assert.ok(gallery.includes(`href="${file}"`), file)
      assert.ok(gallery.includes(`src="${file}"`), file)
      assert.ok(existsSync(join(OUT, file)), file)
    }
  }
})
