import { Gallery, Photo } from "../../../react/index.js"
import captions from "../../../marks/photography.json"
import alternateCaptions from "../../../marks/alternative-photography.json"
import sizes from "../assets/photo-sizes.json"

const mainCaptions: Record<string, Record<string, string>> = captions
const moreCaptions: Record<string, Record<string, string>> = alternateCaptions
const primarySizes: Record<string, number[]> = sizes.primary
const alternateSizes: Record<string, number[]> = sizes.alternates
const wideRoles = new Set(["chapter", "tools", "finished"])

export function MarkPhotography({ slug, section }: {
  slug: string
  section: "history" | "gallery" | "alternates"
}) {
  const alternate = section === "alternates"
  const images = Object.entries((alternate ? moreCaptions : mainCaptions)[slug] ?? {}).filter(
    ([role]) => (role === "history") === (section === "history"),
  )
  if (!images.length) return null

  const gallery = (
    <Gallery className={alternate ? "ks-gallery-mosaic" : undefined}>
      {images.map(([role, caption]) => {
        const path = `/marks/${slug}/photos/${alternate ? "alternatives/" : ""}${role}.webp`
        const [width, height] = alternate ? alternateSizes[role] : primarySizes[role] ?? primarySizes.default
        return (
          <Photo
            key={role}
            src={path}
            href={path}
            width={width}
            height={height}
            caption={caption}
            wide={!alternate && wideRoles.has(role)}
          />
        )
      })}
    </Gallery>
  )
  // tools/tests/site.test.mjs finds the main gallery by this class.
  return section === "gallery" ? <div className="ks-mark-photos">{gallery}</div> : gallery
}
