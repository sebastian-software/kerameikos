import { Action, Badge, Grid, Wordmark } from "../../../react/index.js"

import type { Product } from "../family"
import { Mark } from "./Mark"
import { Metrics } from "./Metrics"

const host = (url: string) => url.replace(/^https?:\/\/|\/$/g, "")

/** One file as a download, shown on paper whatever the page is in. */
function Tile({ product, file, label, wide = false }: {
  product: Product
  file: string
  label: string
  wide?: boolean
}) {
  const path = `/marks/${product.slug}/${file}`
  const size = wide ? " ks-tile-wide" : file.includes("small") ? " ks-tile-small" : ""
  return (
    <a className={`ks-tile kr-light${size}`} href={path} download aria-label={`${label}: ${product.name}, ${file}`}>
      <img src={path} alt="" loading="lazy" />
      <span className="kr-label">{label}</span>
    </a>
  )
}

/**
 * A product as a plate: its mark shown large with the small version beside it, what it is, and
 * its files behind a disclosure. The files are shown on paper only: the versions for dark
 * grounds look the same there, so they are offered as plain downloads beneath.
 */
export function ProductPlate({ product }: { product: Product }) {
  const { slug, name } = product
  const onPaper = (files: Product["marks"]) => files.filter((file) => file.scheme === "light")
  const onDark = [...product.marks, ...product.lockups].filter((file) => file.scheme === "dark")
  return (
    <article className="ks-plate" id={slug} aria-labelledby={`${slug}-name`}>
      <div className="ks-plate-head">
        <div className="ks-plate-marks">
          <a className="ks-plate-mark" href={`/marks/${slug}/`} aria-label={`The idea behind the ${name} mark`}>
            <Mark slug={slug} />
          </a>
          <span className="ks-plate-small">
            <Mark slug={slug} small />
          </span>
        </div>
        <div>
          <h3 id={`${slug}-name`}>
            <Wordmark>{name}</Wordmark>
          </h3>
          <p className="ks-what">{product.what}</p>
          <p className="ks-motif">
            <span className="kr-label">Mark</span> {product.motif}: {product.stands}.
          </p>
          <p className="ks-facts">
            {product.status === "open-source" ? (
              <Badge tone="accent">Open source · {product.license}</Badge>
            ) : (
              <Badge>Commercial</Badge>
            )}
            {product.homepage ? <a href={product.homepage}>{host(product.homepage)}</a> : null}
            {product.repository ? <a href={product.repository}>GitHub</a> : null}
            {!product.homepage && !product.repository ? <span className="ks-quiet">No public page yet</span> : null}
          </p>
          {product.metrics ? <Metrics repo={product.metrics} /> : null}
        </div>
      </div>
      <p className="ks-plate-actions">
        <Action size="small" href={`/packages/${slug}.zip`} download>
          Brand package (.zip)
        </Action>
        <a href={`/marks/${slug}/`}>
          Idea and history<span className="ks-visually-hidden"> of the {name} mark</span>
        </a>
      </p>
      <details className="ks-files">
        <summary>
          <span className="kr-label">
            All files<span className="ks-visually-hidden"> of {name}</span>
          </span>
        </summary>
        <Grid columns={4} className="ks-tiles">
          {onPaper(product.marks).map((file) => (
            <Tile key={file.file} product={product} {...file} />
          ))}
        </Grid>
        <Grid columns={1} className="ks-tiles ks-lockups">
          {onPaper(product.lockups).map((file) => (
            <Tile key={file.file} product={product} {...file} wide />
          ))}
        </Grid>
        <p className="ks-downloads">
          {onDark.map((file) => (
            <a key={file.file} href={`/marks/${slug}/${file.file}`} download>
              {file.file}
            </a>
          ))}
          {product.rasters.map((raster) => (
            <a key={raster.path} href={`/marks/${slug}/${raster.path}`} download>
              {raster.label}
            </a>
          ))}
        </p>
      </details>
    </article>
  )
}
