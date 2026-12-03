// Checks the React components of react/index.js: the markup they render, and that their
// hand-written types accept the ways they are meant to be used.
//
//   npm ci && node --test tools/tests/
import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import * as kr from "../../react/index.js"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
// Without the preload hints React 19 puts before the markup of an image.
const html = (element) => renderToStaticMarkup(element).replace(/<link rel="preload"[^>]*\/>/g, "")

test("every class a component renders exists in the stylesheet", () => {
  const css = readFileSync(join(REPO, "theme", "theme.css"), "utf8")
  const markup = html(
    h(
      kr.Band,
      { tone: "mist", scheme: "dark" },
      h(kr.BandHeader, { kicker: "k", title: "t", lede: "l", center: true, size: "display" }),
      h(kr.Lockup, { name: "Tereon", mark: "a.svg", markOnDark: "b.svg" }),
      h(kr.Wordmark, null, "Naos"),
      h(kr.Eyebrow, null, "e"),
      h(kr.Grid, { columns: 3 }, h("div")),
      h(kr.Rail, { tone: "emphasis" }),
      h(kr.Action, { variant: "quiet", size: "small" }, "a"),
      h(kr.Badge, { tone: "accent" }, "b"),
      h(kr.Listing, { code: "x" }),
      h(kr.Scheme, { scheme: "light" }),
      h(kr.Workshop, { software: "s.svg", consulting: "c.svg" }),
    ),
  )
  const used = new Set([...markup.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(" ")))
  assert.ok(used.size > 20)
  for (const name of used) assert.ok(css.includes(`.${name}`), `theme.css has no .${name}`)
})

test("a lockup is a link with href, shows the name once, and hides the marks from readers", () => {
  const light = html(h(kr.Lockup, { href: "/", name: "Tereon", mark: "mark-small.svg" }))
  assert.equal(
    light,
    '<a href="/" class="kr-lockup"><img class="kr-lockup-mark" src="mark-small.svg" alt=""/><span class="kr-lockup-name">Tereon</span></a>',
  )
  const both = html(h(kr.Lockup, { name: "Tereon", mark: "l.svg", markOnDark: "d.svg", size: "3rem" }))
  assert.match(both, /^<span class="kr-lockup" style="--kr-lockup-mark:3rem">/)
  assert.match(both, /class="kr-lockup-mark kr-only-light" src="l\.svg"/)
  assert.match(both, /class="kr-lockup-mark kr-only-dark" src="d\.svg"/)
})

test("an action is a link with href, a typed button without, and takes a router link", () => {
  assert.equal(html(h(kr.Action, { href: "/docs" }, "Docs")), '<a href="/docs" class="kr-action">Docs</a>')
  assert.equal(html(h(kr.Action, null, "Run")), '<button class="kr-action" type="button">Run</button>')
  assert.match(html(h(kr.Action, { type: "submit" }, "Send")), /type="submit"/)
  const RouterLink = ({ to, ...rest }) => h("a", { ...rest, href: `/app${to}` })
  assert.equal(
    html(h(kr.Action, { as: RouterLink, to: "/x", variant: "quiet" }, "Go")),
    '<a class="kr-action kr-action-quiet" href="/app/x">Go</a>',
  )
})

test("a band wraps its content and its header labels it", () => {
  const band = html(
    h(kr.Band, { tone: "parchment", "aria-labelledby": "proof" }, h(kr.BandHeader, { id: "proof", title: "Proof" })),
  )
  assert.equal(
    band,
    '<section aria-labelledby="proof" class="kr-band kr-band-parchment"><div class="kr-wrap">' +
      '<header class="kr-band-header"><h2 id="proof" class="kr-headline">Proof</h2></header></div></section>',
  )
  assert.equal(html(h(kr.Band, { wrap: false }, "x")), '<section class="kr-band">x</section>')
  assert.match(html(h(kr.BandHeader, { title: "T", level: 1, size: "display" })), /<h1 class="kr-display">T<\/h1>/)
})

test("a labeled listing is a region the keyboard reaches", () => {
  assert.equal(html(h(kr.Listing, { code: "a < b" })), '<pre class="kr-listing"><code>a &lt; b</code></pre>')
  assert.equal(
    html(h(kr.Listing, { label: "Install" }, "npm i")),
    '<pre role="region" aria-label="Install" tabindex="0" class="kr-listing"><code>npm i</code></pre>',
  )
})

test("the workshop keeps both logos on a light ground and takes other texts", () => {
  const markup = html(h(kr.Workshop, { software: "s.svg", consulting: "c.svg", texts: { consulting: "Beratung" } }))
  assert.equal(markup.match(/kr-workshop-card kr-light/g).length, 2)
  assert.match(markup, /<img class="kr-workshop-logo" src="s\.svg" alt="Sebastian Software"\/>/)
  assert.match(markup, /<span>Beratung<\/span>/)
  assert.match(markup, /software we build and use ourselves/)
})

test("the types accept the documented uses and reject wrong ones", () => {
  const result = spawnSync(
    process.execPath,
    [join(REPO, "node_modules", "typescript", "bin", "tsc"), "-p", join(REPO, "tools", "tests", "types")],
    { encoding: "utf8" },
  )
  assert.equal(result.status, 0, result.stdout + result.stderr)
})
