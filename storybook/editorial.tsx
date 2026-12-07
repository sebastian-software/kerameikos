import { Fragment, useId, useState } from "react"
import { Listing } from "kerameikos/react"
import { extractionBenchmark, tripCopy } from "./examples"

const syntax = /("[^"\n]*"|<\/?Trans>|\b(?:export|const|import|from|function|return)\b)/

function highlight(line: string) {
  return line.split(syntax).map((token, index) => {
    if (index % 2 === 0) return token
    const type = token.startsWith('"') ? "string" : token.startsWith("<") ? "tag" : "keyword"
    return <span key={index} className={`ins-code-${type}`}>{token}</span>
  })
}

export function CodeExample({ filename, code }: { filename: string; code: string }) {
  return (
    <figure className="ins-editor">
      <figcaption className="ins-editor-bar">
        <span className="ins-editor-lights" aria-hidden="true"><i /><i /><i /></span>
        <span>{filename}</span>
      </figcaption>
      <Listing label={filename}>
        {code.split("\n").map((line, index) => (
          <Fragment key={index}>
            {index ? "\n" : null}<span className="ins-code-line">{highlight(line)}</span>
          </Fragment>
        ))}
      </Listing>
    </figure>
  )
}

export function LivePreview() {
  const [locale, setLocale] = useState<keyof typeof tripCopy>("de")
  return (
    <div className="ins-live" aria-label="Live preview">
      <div className="ins-live-bar">
        <p>Live preview</p>
        <select aria-label="Preview language" value={locale} onChange={(event) => {
          const value = event.currentTarget.value
          if (value === "en" || value === "de" || value === "fr") setLocale(value)
        }}>
          <option value="de">Deutsch</option>
          <option value="en">English</option>
          <option value="fr">Français</option>
        </select>
      </div>
      <p className="ins-live-result" lang={locale} aria-live="polite">{tripCopy[locale]}</p>
    </div>
  )
}

interface MeasurementsProps {
  title: string
  description: string
  report: string
  columns: readonly { id: string; label: string }[]
  rows: readonly {
    profile: string
    measurements: Readonly<Partial<Record<string, { gzipBytes: number }>>>
    frameworkLibraries: readonly { library: string; gzipBytes: number }[]
  }[]
  coreRows: readonly { library: string; coverage: string; gzipBytes: number; exports: readonly string[] }[]
}

const measurementNumber = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatBundleSize(gzipBytes: number) {
  return `${measurementNumber.format(gzipBytes / 1000)}\u00a0kB`
}

const noMeasurement = <><span aria-hidden="true">—</span><span className="ins-screen-reader">No measurement</span></>

export function Measurements({ title, description, report, columns, rows, coreRows }: MeasurementsProps) {
  const titleId = useId()
  const descriptionId = useId()
  const noteId = useId()
  const frameworkRows = rows.filter(({ frameworkLibraries }) => frameworkLibraries.length > 0)

  return (
    <section className="ins-measurements ins-runtime-size" aria-labelledby={titleId}>
      <h3 id={titleId}>{title}</h3>
      <p className="ins-supporting" id={descriptionId}>{description}</p>
      <p className="ins-runtime-scroll-hint">Scroll horizontally to see every library.</p>
      <div className="ins-runtime-table" role="region" tabIndex={0} aria-labelledby={titleId}>
        <table className="ins-data" aria-labelledby={titleId} aria-describedby={`${descriptionId} ${noteId}`}>
          <thead>
            <tr>
              <th scope="col">Profile</th>
              {columns.map(({ id, label }) => <th key={id} scope="col">{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ profile, measurements, frameworkLibraries }) => (
              <tr key={profile}>
                <th scope="row">{profile}</th>
                {columns.map(({ id }) => {
                  if (id === "frameworkSpecific") {
                    return (
                      <td key={id}>
                        {frameworkLibraries.length === 0 ? noMeasurement : frameworkLibraries.map(({ library, gzipBytes }) => (
                          <div className="ins-runtime-framework-value" key={library}>{formatBundleSize(gzipBytes)}</div>
                        ))}
                      </td>
                    )
                  }
                  const measurement = measurements[id]
                  return <td key={id}>{measurement ? formatBundleSize(measurement.gzipBytes) : noMeasurement}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div id={noteId}>
        <p className="ins-benchmark-note">
          Vue and Svelte use Palamedes Core. The FormatJS React profile uses React Intl. Dashes mark unmeasured profiles.
        </p>
        <p className="ins-benchmark-note">
          <strong>General Translation.</strong> Core covers the string and locale APIs in <code>gt-i18n</code>.
          React and Vue include <code>initializeGTSPA</code>, string lookup and rich-text components.
        </p>
      </div>
      <details className="ins-runtime-disclosure ins-framework-libraries">
        <summary>Framework-specific libraries</summary>
        <dl>
          {frameworkRows.map(({ profile, frameworkLibraries }) => (
            <div key={profile}>
              <dt>{profile}</dt>
              {frameworkLibraries.map(({ library, gzipBytes }) => (
                <dd className="ins-runtime-library-note" key={library}>
                  <span>{library}</span><span>{formatBundleSize(gzipBytes)}</span>
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </details>
      <details className="ins-runtime-disclosure ins-core-breakdown">
        <summary>What Core includes</summary>
        <dl>
          {coreRows.map(({ library, coverage, gzipBytes, exports }) => (
            <div key={library}>
              <dt>{library} <span>{formatBundleSize(gzipBytes)} gzip</span></dt>
              <dd>{coverage}</dd>
              <dd><code>{exports.join(", ")}</code></dd>
            </div>
          ))}
        </dl>
      </details>
      <a className="ins-benchmark-source" href={report}>Package versions and results</a>
    </section>
  )
}

export function ExtractionSpeed() {
  const titleId = useId()
  const descriptionId = useId()
  const scopeId = useId()

  return (
    <section className="ins-measurements ins-extraction-speed" aria-labelledby={titleId}>
      <h3 id={titleId}>Extraction speed</h3>
      <p className="ins-supporting" id={descriptionId}>
        {extractionBenchmark.description}
      </p>
      <table className="ins-data" aria-labelledby={titleId} aria-describedby={`${descriptionId} ${scopeId}`}>
        <thead>
          <tr><th scope="col">Tool</th><th scope="col">Median</th></tr>
        </thead>
        <tbody>
          {extractionBenchmark.rows.map(({ tool, version, medianMs }) => (
            <tr key={tool}>
              <th scope="row">{tool} <span className="ins-benchmark-version">{version}</span></th>
              <td>{measurementNumber.format(medianMs)}&nbsp;ms</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ins-benchmark-note" id={scopeId}>The React Intl result covers extraction and export only.</p>
      <a className="ins-benchmark-source" href={extractionBenchmark.report}>Results and methodology</a>
    </section>
  )
}
