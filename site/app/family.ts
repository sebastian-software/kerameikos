// The products, their files, and the palette, as tools/build-site.py reads them from README.md,
// products.json, and DESIGN.md.
import data from "./generated/family.json"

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

export interface Token {
  name: string
  light: string
  dark: string
  use: string
}

export const products: Product[] = data.products
export const palette: Token[] = data.palette
export const repository: string = data.repository
