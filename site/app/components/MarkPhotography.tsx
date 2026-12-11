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

  const classes = {
    gallery: "ks-mark-photos",
    history: "ks-mark-photos ks-mark-history",
    alternates: "ks-mark-photos ks-mark-photos-alternate",
  }
  return (
    <div className={classes[section]}>
      {images.map(([role, caption]) => {
        const path = `/marks/${slug}/photos/${alternate ? "alternatives/" : ""}${role}.webp`
        const [width, height] = alternate ? alternateSizes[role] : primarySizes[role] ?? primarySizes.default
        return (
          <figure key={role} className={!alternate && wideRoles.has(role) ? "ks-mark-photo-wide" : undefined}>
            <a href={path} aria-label={`${caption}. View full image`}>
              <img src={path} alt="" width={width} height={height} loading="lazy" decoding="async" />
            </a>
            <figcaption>{caption}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}
