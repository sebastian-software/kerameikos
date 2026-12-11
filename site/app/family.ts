import catalog from "../../products.json"
import tokens from "../../theme/tokens.json"
import content from "./family-content.json"

export interface ProductFile {
  file: string
  label: string
  scheme: string
}

export interface Product {
  slug: string
  name: string
  what: string
  motif: string
  stands: string
  status: string
  license: string | null
  homepage: string | null
  repository: string | null
  metrics: string | null
  marks: ProductFile[]
  lockups: ProductFile[]
  rasters: { path: string; label: string }[]
}

const marks: ProductFile[] = [
  { file: "mark.svg", label: "Mark", scheme: "light" },
  { file: "mark-on-dark.svg", label: "On dark", scheme: "dark" },
  { file: "mark-mono.svg", label: "One color", scheme: "light" },
  { file: "mark-small.svg", label: "Small", scheme: "light" },
  { file: "mark-small-on-dark.svg", label: "Small on dark", scheme: "dark" },
  { file: "mark-small-mono.svg", label: "Small one color", scheme: "light" },
]
const lockups: ProductFile[] = [
  { file: "lockup.svg", label: "Lockup", scheme: "light" },
  { file: "lockup-on-dark.svg", label: "Lockup on dark", scheme: "dark" },
]
const rasterPaths = [
  "icons/favicon.ico", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png",
  "icons/github-avatar.png", "png/mark.png", "png/mark-on-dark.png", "png/lockup.png", "png/lockup-on-dark.png",
]
const githubAvatars = new Set(["talros"])

export const products: Product[] = (Object.keys(catalog) as Array<keyof typeof catalog>).map((slug) => ({
  slug,
  ...catalog[slug],
  ...content.products[slug],
  marks,
  lockups,
  rasters: rasterPaths
    .filter((path) => path !== "icons/github-avatar.png" || githubAvatars.has(slug))
    .map((path) => ({ path, label: path.split("/").at(-1)! })),
}))

const dark: Record<string, string> = tokens.dark
const uses: Record<string, string> = content.paletteUses
export const palette = Object.entries(tokens.light).map(([name, light]) => ({
  name,
  light,
  dark: dark[name] ?? light,
  use: uses[name],
}))

export const repository = "https://github.com/sebastian-software/kerameikos"
