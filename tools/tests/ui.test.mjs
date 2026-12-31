// Checks the Vanilla Extract components as a product site gets them: the committed build in dist/
// runs in Node (as on a server), renders the classes its stylesheet holds, keeps its tokens apart
// from the older ones, and the licensed Elena files never enter the repository.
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
import * as ui from "../../dist/index.js"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const css = readFileSync(join(REPO, "dist/index.css"), "utf8")
const classes = (markup) => [...markup.matchAll(/class="([^"]*)"/g)].flatMap((match) => match[1].split(/\s+/))

test("the build renders on the server, and every class it renders is in the stylesheet", () => {
  const markup = renderToStaticMarkup(h(ui.Surface, { tone: "clay", as: "section" }, "Chapter"))
  assert.match(markup, /^<section class="kr-[^"]+">Chapter<\/section>$/)
  for (const name of classes(markup)) assert.ok(css.includes(`.${name}`), `.${name} is not in dist/index.css`)
})

test("the header and the lockup render their parts on the server", () => {
  const markup = renderToStaticMarkup(
    h(ui.Header, {
      lockup: h(ui.Lockup, { name: "Palamedes", emblem: "e.svg", href: "/", label: "Palamedes, home" }),
      links: [{ label: "Docs", href: "/docs/" }],
      github: { href: "https://github.com/x/y" },
      languages: [
        { code: "en", label: "English", current: true },
        { code: "el", label: "Ελληνικά" },
      ],
      navLabel: "Palamedes",
    }),
  )
  assert.match(markup, /<a href="\/" aria-label="Palamedes, home"/)
  assert.match(markup, /<nav class="[^"]+" aria-label="Palamedes"><a class="[^"]+" href="\/docs\/">Docs<\/a>/)
  assert.match(markup, /<span>EN<\/span><span class="[^"]+">, Language: English<\/span>/)
  assert.match(markup, /aria-current="true" lang="en">English</)
  assert.match(markup, /aria-disabled="true"><span lang="el">Ελληνικά<\/span> <small>not available yet<\/small>/)
  assert.equal((markup.match(/<details/g) ?? []).length, 2)
  for (const name of classes(markup)) assert.ok(css.includes(`.${name}`), `.${name} is not in dist/index.css`)
})

test("the header floats as an island when asked, and stands on the ground otherwise", () => {
  const props = (island, children) => ({
    lockup: h(ui.Lockup, { name: "Palamedes", emblem: "e.svg", size: "footer", href: "/" }),
    links: [{ label: "Docs", href: "/docs/" }],
    navLabel: "Palamedes",
    island,
    children,
  })
  const standing = renderToStaticMarkup(h(ui.Header, props()))
  const compact = renderToStaticMarkup(h(ui.Header, props("compact", h("button", { type: "button" }, "Search"))))
  const bold = renderToStaticMarkup(h(ui.Header, props("bold")))
  // React puts a preload link for the emblem first; the header follows it.
  const rootClasses = (markup) => markup.match(/<header class="([^"]+)"/)[1].split(" ")
  // The standing header keeps its markup: the row sits right inside the header.
  assert.equal(rootClasses(standing).length, 1)
  assert.match(standing, /<header class="[^"]+"><div class="[^"]+"><a href="\/"/)
  // The island adds one class, the bold island two, and the paper wraps the row and the site's controls.
  assert.equal(rootClasses(compact).length, 2)
  assert.equal(rootClasses(bold).length, 3)
  assert.deepEqual(rootClasses(bold).slice(0, 2), rootClasses(compact))
  assert.match(compact, /<header class="[^"]+"><div class="[^"]+"><div class="[^"]+"><a href="\/"/)
  assert.match(compact, /<\/details><\/div><button type="button">Search<\/button><\/div><\/header>$/)
  for (const markup of [compact, bold]) {
    for (const name of classes(markup)) assert.ok(css.includes(`.${name}`), `.${name} is not in dist/index.css`)
  }
})

test("the island's paper is translucent, and solid where the reader asks for less transparency", () => {
  assert.match(css, /background: rgba\(251, 248, 241, 0\.7\);\s*-webkit-backdrop-filter: blur\(18px\) saturate\(1\.3\);\s*backdrop-filter: blur\(18px\) saturate\(1\.3\);/)
  assert.match(css, /border-radius: var\(--kr-radius-plate\);/)
  assert.match(css, /@media \(prefers-reduced-transparency: reduce\) {[^@]*backdrop-filter: none;\s*background: rgb\(250, 246, 239\);/)
  assert.match(css, /--kr-layout-island-room: 5\.3rem;/)
  assert.match(css, /--kr-layout-island-room-bold: 7\.7056rem;/)
  assert.equal(ui.vars.layout.islandRoom, "var(--kr-layout-island-room)")
})

test("a blur keeps its standard property when a site minifies the stylesheet", () => {
  // Lightning CSS keeps only the prefixed property when it comes last, and Chrome and Firefox ignore that one.
  const prefixed = css.match(/-webkit-backdrop-filter: ([^;]+);/g)
  const pairs = css.match(/-webkit-backdrop-filter: ([^;]+);\s*backdrop-filter: \1;/g)
  assert.ok(prefixed.length > 0)
  assert.equal(pairs.length, prefixed.length)
})

test("the island brings a veil that dissolves the page above it, in no color of its own", () => {
  const veil = /<div class="([^"]+)" aria-hidden="true"><\/div>/
  const header = (island) => renderToStaticMarkup(h(ui.Header, { lockup: "Palamedes", links: [], navLabel: "Palamedes", island }))
  assert.doesNotMatch(header(), veil)
  assert.match(header("compact"), new RegExp(`^${veil.source}<header`))
  assert.match(header("bold"), new RegExp(`^${veil.source}<header`))
  const name = renderToStaticMarkup(h(ui.HeaderVeil)).match(veil)[1]
  const rule = css.match(new RegExp(`\\n\\.${name} {[^}]*}`))[0]
  assert.match(rule, /position: fixed;/)
  assert.match(rule, /backdrop-filter: blur\(18px\);/)
  assert.match(rule, /mask-image: linear-gradient\(#000 0\.7rem, transparent\);/)
  assert.doesNotMatch(rule, /background/)
  // Safari on iOS takes the color behind the clock from here: a plain color, and no blur.
  const ios = css.match(new RegExp(`@supports \\(-webkit-touch-callout: none\\) {\\s*\\.${name} {([^}]*)}`))[1]
  assert.match(ios, /backdrop-filter: none;\s*background-color: var\(--kr-surface-ground-color\);/)
})

/** A page 400 px wide for the veil: a scroll position, frames run by hand, and elements with a box and a style. */
const page = (t, scrollHeight) => {
  const before = { document: globalThis.document, window: globalThis.window, getComputedStyle: globalThis.getComputedStyle, ResizeObserver: globalThis.ResizeObserver }
  t.after(() => Object.assign(globalThis, before))
  let frame
  let scrolled
  let time = 0
  const window = {
    scrollY: 0,
    innerHeight: 800,
    addEventListener: (_, listener) => (scrolled = listener),
    removeEventListener: () => (scrolled = undefined),
    requestAnimationFrame: (callback) => ((frame = callback), 1),
    cancelAnimationFrame: () => (frame = undefined),
  }
  const element = (top, height, backgroundColor, { width = 400, position = "static", display = "block" } = {}, children = []) => ({
    children,
    style: { backgroundColor, position, display },
    getBoundingClientRect: () => ({ width, height, top: top - window.scrollY, bottom: top + height - window.scrollY }),
  })
  const root = { ...element(0, scrollHeight, "rgba(0, 0, 0, 0)"), clientWidth: 400, scrollHeight }
  class ResizeObserver {
    observe() {}
    disconnect() {}
  }
  Object.assign(globalThis, { window, ResizeObserver, document: { documentElement: root, body: root }, getComputedStyle: (one) => one.style })
  const veil = { offsetHeight: 68, style: { backgroundColor: "", removeProperty: () => (veil.style.backgroundColor = "") } }
  /** The page at a height, one frame later. */
  const to = (y) => {
    if (y !== window.scrollY) {
      window.scrollY = y
      scrolled?.()
    }
    const run = frame
    frame = undefined
    run?.((time += 16))
    return veil.style.backgroundColor
  }
  return { root, element, veil, to, isIdle: () => frame === undefined }
}
const stone = "rgb(243, 238, 227)"
const grove = "rgb(44, 58, 37)"

test("the veil takes the color of the ground, not of a card, a glass, or the header", (t) => {
  const { root, element } = page(t, 3000)
  globalThis.window.scrollY = 500
  root.children = [
    element(0, 0, "rgb(9, 9, 9)", { display: "none" }),
    element(500, 60, "rgb(1, 1, 1)", { position: "fixed" }),
    element(0, 3000, stone, {}, [
      element(0, 0, "rgba(0, 0, 0, 0)", { width: 0, display: "contents" }, [element(1000, 800, grove)]),
      element(1100, 200, "rgb(2, 2, 2)", { width: 364 }, [element(1100, 200, "rgb(3, 3, 3)")]),
      element(1400, 200, "rgba(3, 3, 3, 0.7)"),
      element(1400, 200, "oklch(0.5 0.1 90 / 0.5)"),
    ]),
  ]
  const grounds = ui.readGrounds()
  assert.deepEqual(grounds, [
    { top: 0, bottom: 3000, color: stone },
    { top: 1000, bottom: 1800, color: grove },
  ])
  assert.deepEqual([0, 999, 1000, 1150, 1450, 1799, 1800, 3000].map((y) => ui.groundAt(grounds, y)), [stone, stone, grove, grove, grove, grove, stone, undefined])
})

test("the veil changes ahead of the ground, by as long as Safari takes to show it", (t) => {
  assert.equal(ui.aheadOf([{ time: 0, y: 100 }]), 100)
  assert.equal(ui.aheadOf([{ time: 0, y: 100 }, { time: 50, y: 200 }]), 440)
  assert.equal(ui.aheadOf([{ time: 0, y: 200 }, { time: 50, y: 100 }]), -140)

  const { root, element, veil, to, isIdle } = page(t, 6000)
  root.children = [element(0, 6000, stone, {}, [element(2000, 1000, grove)])]
  const stop = ui.followGround(veil)
  assert.equal(to(0), stone)
  assert.ok(isIdle())

  // 48 px a frame are 3 px a millisecond, so 360 px ahead. The veil's middle is 34 px down the window.
  const change = (from, step) => {
    const start = to(from)
    let y = from
    while (to((y += step)) === start) assert.ok(y > 0 && y < 6000)
    return y
  }
  const down = change(960, 48)
  assert.ok(down >= 2000 - 34 - 360 && down < 2000 - 34 - 360 + 48, `${down}`)
  const up = change(4176, -48)
  assert.ok(up <= 3000 - 34 + 360 && up > 3000 - 34 + 360 - 48, `${up}`)

  // A scroll that stops short of the edge takes the color back, and then the veil rests.
  assert.equal(veil.style.backgroundColor, grove)
  for (let i = 0; i < 5; i++) to(up)
  assert.equal(veil.style.backgroundColor, stone)
  assert.ok(isIdle())

  // A jump has no speed, and the page's end holds the look ahead.
  assert.equal(to(1000), stone)
  assert.equal(to(5150), stone)
  assert.equal(to(5200), stone)
  stop()
  assert.equal(veil.style.backgroundColor, "")
})

test("the bold island follows the scroll position both ways, and switches halfway when still", () => {
  assert.equal(ui.ISLAND_SHRINK, 80)
  assert.equal(ui.islandOpen(0), 1)
  assert.equal(ui.islandOpen(-30), 1)
  assert.equal(ui.islandOpen(20), 0.75)
  assert.equal(ui.islandOpen(40), 0.5)
  assert.equal(ui.islandOpen(80), 0)
  assert.equal(ui.islandOpen(500), 0)
  // No timer and no memory: the same position gives the same size, whichever way the reader came.
  assert.equal(ui.islandOpen(60), ui.islandOpen(60))
  assert.equal(ui.islandOpen(39, true), 1)
  assert.equal(ui.islandOpen(41, true), 0)
})

test("the footer, the sender band, and the sign-up form render their parts on the server", () => {
  const markup = renderToStaticMarkup(
    h("div", null, [
      h(ui.Sender, {
        key: "sender",
        statement: "Made by us.",
        consulting: { note: "Help.", link: { label: "Work with us", href: "https://sebastian-consulting.com/" } },
      }),
      h(ui.Footer, {
        key: "footer",
        lockup: h(ui.Lockup, { name: "Palamedes", emblem: "e.svg", size: "footer", href: "#top" }),
        line: "One line.",
        signUp: h(ui.SignUpForm, { heading: "News", closedNote: "Not open yet." }),
        columns: [{ title: "Project", links: [{ label: "GitHub", href: "https://github.com/x/y", icon: h(ui.GitHubMark), external: true }] }],
        copyright: "© Sebastian Software GmbH",
        legal: [{ label: "Imprint", href: "/imprint" }],
        built: "Built today",
      }),
    ]),
  )
  assert.match(markup, /<section class="[^"]+" aria-labelledby="([^"]+)">.*<p class="[^"]+" id="\1">Made by us\.<\/p>/)
  assert.match(markup, /<img class="[^"]+" src="[^"]*sebastian-software[^"]*\.svg" width="212" height="41" alt="Sebastian Software GmbH"/)
  assert.match(markup, /<img class="[^"]+" src="[^"]*sebastian-consulting[^"]*\.svg" width="212" height="40" alt="Sebastian Consulting"/)
  assert.match(markup, /<a rel="noopener" href="https:\/\/sebastian-consulting.com\/" class="[^"]+">Work with us<\/a>/)
  assert.match(markup, /<footer class="[^"]+">/)
  assert.match(markup, /<nav class="[^"]+" aria-label="Project"><p class="[^"]+">Project<\/p>/)
  assert.match(markup, /rel="noopener"><svg[^>]+aria-hidden="true"[^>]*>.*<\/svg><span>GitHub<\/span><\/a>/)
  // Without script the form stays hidden behind its closed note.
  assert.match(markup, /Not open yet\.<\/p><form[^>]+hidden=""/)
  assert.match(markup, /role="status"><\/p>/)
  for (const name of classes(markup)) assert.ok(css.includes(`.${name}`), `.${name} is not in dist/index.css`)
})

test("the station label, the cards, and the bubble render their parts on the server", () => {
  const markup = renderToStaticMarkup(
    h("div", null, [
      h(ui.StationLabel, { key: "label", numeral: "IV", name: "Translated", spoken: "Stop 4: ", dock: "-2rem", reached: false }),
      h(ui.Cards, { key: "cards" }, h(ui.Card, { title: "Lingui", href: "/lingui", marker: { label: "timed", href: "#ii" } }, "The closest relative.")),
      h("p", { key: "text" }, ["A ", h(ui.Term, { key: "t", bubble: "macro" }, "macro"), "."]),
      h(ui.Bubble, { key: "bubble", id: "macro", title: "Macro" }, "Code that is rewritten."),
    ]),
  )
  assert.match(markup, /<p class="[^"]+" style="--[^:]+:-2rem">/)
  assert.match(markup, /<span class="[^"]+" aria-hidden="true">IV<\/span><span class="[^"]+"><span class="[^"]+">Stop 4: <\/span>Translated<\/span>/)
  assert.match(markup, /<ul class="[^"]+"><li class="[^"]+"><h3 class="[^"]+"><a href="\/lingui">Lingui<\/a><\/h3><p>The closest relative\.<\/p>/)
  // Before the script runs, the term opens its bubble as a native popover.
  assert.match(markup, /<button type="button" class="[^"]+" popoverTarget="macro">macro<\/button>/)
  assert.match(markup, /<div id="macro" popover="auto" role="note" aria-labelledby="macro-title"/)
  assert.match(markup, /<button type="button" class="[^"]+" popoverTarget="macro" popoverTargetAction="hide" autofocus="" data-kr-close="">Close<\/button>/)
  for (const name of classes(markup)) assert.ok(css.includes(`.${name}`), `.${name} is not in dist/index.css`)
})

test("the tokens are custom properties with stable names", () => {
  assert.equal(ui.vars.color.clay, "var(--kr-color-clay)")
  assert.equal(ui.vars.surface.ground, "var(--kr-surface-ground)")
  assert.equal(ui.vars.step["-2"], "var(--kr-step--2)")
  assert.match(css, /:root\s*{[^}]*--kr-color-clay: #a94b29;/)
})

test("the new tokens do not redeclare the older ones of theme/tokens.css", () => {
  const declared = (sheet) => new Set([...sheet.matchAll(/(--kr-[a-z0-9-]+)\s*:/g)].map((match) => match[1]))
  const older = declared(readFileSync(join(REPO, "theme/tokens.css"), "utf8"))
  const shared = [...declared(css)].filter((name) => older.has(name))
  assert.deepEqual(shared, [])
})

test("the faces: Cinzel Hellenic beside the stylesheet, Elena only by URL", () => {
  assert.match(css, /src: url\("\.\/assets\/CinzelHellenic-Regular-[A-Z0-9]+\.woff2"\)/)
  assert.match(css, /url\("?https:\/\/assets\.sebastian-software\.com\/fonts\/Elena\/Elena-Regular-latin-[0-9a-f]+\.woff2"?\)/)
  assert.match(css, /@font-face {[^}]*size-adjust: 83\.5%;[^}]*font-family: "?Elena Fallback"?;/)
  const tracked = spawnSync("git", ["ls-files"], { cwd: REPO, encoding: "utf8" }).stdout.split("\n")
  assert.deepEqual(tracked.filter((path) => /elena/i.test(path) && /\.(woff2?|ttf|otf)$/i.test(path)), [])
})

test("the page stylesheet sets the fluid root and reads the tokens without declaring them", () => {
  const page = readFileSync(join(REPO, "dist/page.css"), "utf8")
  assert.match(page, /html\s*{[^}]*font-size: min\(/)
  assert.doesNotMatch(page, /--kr-[a-z-]+\s*:/)
})
