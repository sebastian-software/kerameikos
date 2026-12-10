import { readFileSync } from "node:fs"
import { mkdir } from "node:fs/promises"
import { dirname, join } from "node:path"
import sharp from "sharp"

const [stage] = process.argv.slice(2)
const photos = JSON.parse(readFileSync(0, "utf8"))

async function render({ source, output, width, height, crop }) {
  const destination = join(stage, output)
  await mkdir(dirname(destination), { recursive: true })
  let image = sharp(source)
  if (crop) {
    const rect = /^(\d+)x(\d+)\+(\d+)\+(\d+)$/.exec(crop)
    if (!rect) throw new Error(`Invalid crop for ${output}: ${crop}`)
    const [, cropWidth, cropHeight, left, top] = rect.map(Number)
    image = image.extract({ width: cropWidth, height: cropHeight, left, top })
  }
  await image.resize(width, height, { fit: "cover", position: "centre" }).webp({ quality: 84 }).toFile(destination)
}

for (let start = 0; start < photos.length; start += 4) {
  await Promise.all(photos.slice(start, start + 4).map(render))
}
