// Checks the built Components page (site/build/client/guide/components): that it renders a live
// specimen of every component react/index.js exports, so a new component without one fails,
// and that each specimen shows the HTML it renders. Without a build the checks are skipped:
//
//   npm run build && npm test
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import * as kr from "../../react/index.js"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const PAGE = join(REPO, "site", "build", "client", "guide", "components", "index.html")
const built = existsSync(PAGE)
const skip = built ? false : "site/build/client is missing; run `npm run build` first"
const html = built ? readFileSync(PAGE, "utf8") : ""

test("the Components page has a specimen and an anchor for every component", { skip }, () => {
  const exported = Object.keys(kr)
  assert.ok(exported.length >= 20)
  for (const name of exported) {
    assert.ok(html.includes(`data-specimen="${name}"`), `${name} has no specimen`)
    assert.ok(html.includes(`<h2 id="${name.toLowerCase()}">`), `${name} has no section`)
  }
  const shown = new Set([...html.matchAll(/data-specimen="([^"]+)"/g)].map((m) => m[1]))
  for (const name of shown) assert.ok(exported.includes(name), `${name} is not an export of react/index.js`)
})

test("every specimen shows its React and its HTML form", { skip }, () => {
  const specimens = html.split('data-specimen="').slice(1)
  for (const specimen of specimens) {
    const name = specimen.slice(0, specimen.indexOf('"'))
    assert.match(specimen, /aria-label="[^"]*: React"/, name)
    assert.match(specimen, /aria-label="[^"]*: HTML"[^>]*><code>&lt;/, name)
  }
})

test("the specimens keep the page's outline: one h1, and no level skipped", { skip }, () => {
  const article = html.slice(html.indexOf('<article'), html.indexOf("</article>"))
  const levels = [...article.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  assert.equal(levels.filter((level) => level === 1).length, 1)
  levels.reduce((previous, level) => {
    assert.ok(level <= previous + 1, `h${level} follows h${previous}`)
    return level
  }, 0)
})
