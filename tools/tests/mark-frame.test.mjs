import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import sharp from "sharp"

const root = new URL("../../", import.meta.url)
const products = JSON.parse(readFileSync(new URL("products.json", root), "utf8"))

test("the full marks reserve ten units inside the ring and compact marks use that space", () => {
  for (const slug of Object.keys(products)) {
    for (const [size, radius] of [["mark", 97], ["mark-small", 107]]) {
      for (const variant of ["", "-on-dark", "-mono"]) {
        const path = `marks/${slug}/${size}${variant}.svg`
        const svg = readFileSync(new URL(path, root), "utf8")
        assert.match(svg, /viewBox="0 0 240 240"/, path)
        const clip = svg.match(/<clipPath\b[^>]*>\s*<circle\b[^>]*>/)?.[0]
        const ring = svg.match(/<circle\b[^>]*>\s*<\/svg>/)?.[0]
        assert.ok(clip && ring, path)
        for (const circle of [clip, ring]) {
          assert.match(circle, /\bcx="120"/, path)
          assert.match(circle, /\bcy="120"/, path)
        }
        assert.ok(clip.includes(`r="${radius}"`), path)
        assert.match(ring, /\br="112"/, path)
        assert.match(ring, /stroke-width="10"/, path)
      }
    }
  }
})

test("Apello leaves both forearms open where the window cuts them", async () => {
  for (const variant of ["", "-mono", "-on-dark"]) {
    const path = `marks/apello/mark${variant}.svg`
    const svg = readFileSync(new URL(path, root))
    const { data, info } = await sharp(svg, { density: 288 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const scale = info.width / 240
    // Sample just inside the clipping circle on either side of the tunic.
    for (const degrees of [68, 119, 155]) {
      const angle = degrees * Math.PI / 180
      const x = Math.floor(scale * (120 + 96.2 * Math.cos(angle)))
      const y = Math.floor(scale * (120 + 96.2 * Math.sin(angle)))
      const pixel = (y * info.width + x) * 4
      if (variant === "-on-dark") {
        assert.deepEqual([...data.subarray(pixel, pixel + 4)], [250, 249, 244, 255], path)
      } else {
        assert.equal(data[pixel + 3], 0, path)
      }
    }
  }
})
