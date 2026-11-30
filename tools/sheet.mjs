// Render all marks on one sheet, to hand to an image model in one request.
// usage: NODE_PATH=$(npm root -g) node tools/sheet.mjs out.png [mark-file]
// The marks stand in a grid in products.json order, without labels, each 560 px wide.
// mark-file is mark.svg by default; mark-small.svg renders the small versions for review.
import { createRequire } from "node:module"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
const { chromium } = createRequire(import.meta.url)("playwright")
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
export const SHEET_ORDER = Object.keys(JSON.parse(fs.readFileSync(path.join(root, "products.json"), "utf8")))
const columns = Math.ceil(Math.sqrt(SHEET_ORDER.length))
const rows = Math.ceil(SHEET_ORDER.length / columns)
const [, , out, file = "mark.svg"] = process.argv
if (!out) {
  console.error("usage: sheet.mjs out.png [mark-file]")
  process.exit(1)
}
const cell = (product, index) => {
  const svg = fs
    .readFileSync(path.join(root, "marks", product, file), "utf8")
    .replace("<svg ", '<svg width="560" height="560" ')
    .replaceAll("-window", `-window-${index}`)
  return `<div>${svg}</div>`
}
const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: columns * 640 + 80, height: rows * 640 + 80 },
})
await page.setContent(
  `<body style="margin:0;padding:80px;background:#FAF9F4;display:grid;grid-template-columns:repeat(${columns},560px);gap:80px">${SHEET_ORDER.map(cell).join("")}</body>`,
)
await page.screenshot({ path: out })
await browser.close()
