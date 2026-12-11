import assert from "node:assert/strict"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { resolve, join } from "node:path"
import { test } from "node:test"
import { unzipSync, strFromU8 } from "fflate"
import sharp from "sharp"

const root = resolve(import.meta.dirname, "../..")
const output = join(root, "site/build/client")
const skip = !existsSync(join(output, "index.html")) && "Run npm run build first"
const read = (file) => readFileSync(join(root, file), "utf8")
const json = (file) => JSON.parse(read(file))
const jsonLines = (file) => read(file).trim().split("\n").map(JSON.parse)

test("the public build contains optimized photos at the expected URLs and sizes", { skip }, async () => {
  const size = json("site/app/assets/photo-sizes.json")
  const photos = [
    ...jsonLines("storybook/design/photo-generation.jsonl").map((row) => [row.asset, row.width, row.height]),
    ...jsonLines("site/app/assets/homepage/prompts.jsonl").map((row) => [`homepage/${row.file}`, row.width, row.height]),
    ...jsonLines("storybook/design/photo-alternatives.jsonl").map((row) => [
      row.image.replace(/\.jpg$/, ".webp"), ...size.alternates[row.role],
    ]),
  ]
  for (const [file, width, height] of photos) {
    const info = await sharp(join(output, file)).metadata()
    assert.deepEqual([info.format, info.width, info.height], ["webp", width, height], file)
  }
  for (const folder of ["marks", "homepage"]) {
    const publicFiles = readdirSync(join(output, folder), { recursive: true })
    assert.deepEqual(publicFiles.filter((file) => /\.jpe?g$/i.test(file)), [])
  }
})

test("each brand ZIP contains the shipped artwork, icons, typeface and guide", { skip }, () => {
  for (const [slug, { name }] of Object.entries(json("products.json"))) {
    const zip = unzipSync(readFileSync(join(output, "packages", `${slug}.zip`)))
    const files = [
      ...readdirSync(join(root, "marks", slug)).filter((file) => file.endsWith(".svg")),
      ...["icons", "png"].flatMap((dir) =>
        readdirSync(join(root, "marks", slug, dir)).map((file) => `${dir}/${file}`),
      ),
    ]
    const fonts = ["CinzelHellenic-Regular.woff2", "CinzelHellenic-Regular.ttf", "OFL.txt"]
    const guide = `${slug}/README.txt`
    const expected = [...files.map((file) => `${slug}/${file}`), ...fonts.map((file) => `${slug}/fonts/${file}`), guide]
    assert.deepEqual(Object.keys(zip).sort(), expected.sort(), slug)
    for (const file of files) {
      assert.deepEqual(Buffer.from(zip[`${slug}/${file}`]), readFileSync(join(root, "marks", slug, file)), file)
    }
    for (const font of fonts) {
      assert.deepEqual(Buffer.from(zip[`${slug}/fonts/${font}`]), readFileSync(join(root, font)), font)
    }
    assert.ok(strFromU8(zip[guide]).startsWith(`${name} brand package\n`), guide)
  }
})
