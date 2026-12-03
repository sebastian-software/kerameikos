// Renders site/og-image.png, the picture a link to the overview page shows when it is shared:
// the family's name above the small marks of all products, 1200 x 630 px, on paper.
// The output is committed; run this after adding a product or changing a small mark:
//
//   NODE_PATH=$(npm root -g) node tools/build-og.mjs
//
// It needs Playwright with Chromium and no other tool.
import { readFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const tokens = JSON.parse(readFileSync(join(ROOT, "theme", "tokens.json"), "utf8"))
const products = Object.keys(JSON.parse(readFileSync(join(ROOT, "products.json"), "utf8")))
const font = readFileSync(join(ROOT, "CinzelHellenic-Regular.woff2")).toString("base64")
const { paper, ink, "ink-3": quiet, hair } = tokens.light

// Two rows, so that every mark is as large as the picture allows.
const columns = Math.ceil(products.length / 2)
const marks = products
  .map((product) => readFileSync(join(ROOT, "marks", product, "mark-small.svg"), "utf8"))
  .join("")

const page = `<!doctype html><style>
@font-face { font-family: "Cinzel Hellenic"; src: url(data:font/woff2;base64,${font}) format("woff2"); }
body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 56px 72px;
  display: flex; flex-direction: column; background: ${paper}; color: ${ink}; }
p { margin: 0; font: 20px ${tokens.fonts.mono}; letter-spacing: ${tokens.tracking.eyebrow};
  text-transform: uppercase; color: ${quiet}; }
h1 { margin: 14px 0 0; padding-bottom: 28px; border-bottom: 1px solid ${hair};
  font: 400 72px/1 ${tokens.fonts.display}; letter-spacing: ${tokens.tracking.wordmark}; text-transform: uppercase; }
div { flex: 1; display: grid; grid-template-columns: repeat(${columns}, 1fr); gap: 20px;
  align-content: end; justify-items: center; }
svg { width: 160px; height: 160px; }
</style><body><p>Sebastian Software · Brand assets</p><h1>Kerameikos</h1><div>${marks}</div></body>`

const { chromium } = createRequire(import.meta.url)("playwright")
const browser = await chromium.launch()
try {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await tab.setContent(page)
  await tab.evaluate(() => document.fonts.ready)
  const out = join(ROOT, "site", "og-image.png")
  mkdirSync(dirname(out), { recursive: true })
  await tab.screenshot({ path: out, type: "png" })
  console.log("wrote site/og-image.png")
} finally {
  await browser.close()
}
