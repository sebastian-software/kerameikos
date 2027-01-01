import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import sharp from "sharp"

// The bronze face sits on a navy plaque. Merging both inks would erase it.
for (const size of ["mark", "mark-small"]) {
  test(`Apello ${size} keeps the portrait visible in a single ink`, async () => {
    async function render(suffix) {
      const file = new URL(`../../marks/apello/${size}${suffix}.svg`, import.meta.url)
      const svg = readFileSync(file, "utf8")
      assert.doesNotMatch(svg, /data-hermogen-incomplete|<image\b/)
      return sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer()
    }
    const color = await render("")
    const mono = await render("-mono")
    let bronze = 0
    let open = 0
    // Sample the central part of the plaque, clear of the outer ring.
    for (let y = 95; y < 145; y++) {
      for (let x = 155; x < 198; x++) {
        const i = (240 * y + x) * 4
        if (color[i] > 160 && color[i + 3] > 240) {
          bronze++
          if (mono[i + 3] < 32) open++
        }
      }
    }
    assert.ok(bronze > 100)
    assert.ok(open / bronze > 0.9)
  })
}
