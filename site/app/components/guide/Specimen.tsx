import type { ReactElement, ReactNode } from "react"
import { Listing } from "../../../../react/index.js"

import { markup } from "./markup"
import "./components-page.css"

/**
 * One specimen of the Components page: the component as it renders, on the page ground, above
 * its React form and the HTML it renders. `name` is the export it shows; the page's test
 * checks that every export of kerameikos/react has one.
 */
export function Specimen({
  name,
  title,
  react,
  note,
  children,
}: {
  name: string
  /** What this specimen shows, such as "Variants" or "A long German headline". */
  title: string
  react: string
  note?: ReactNode
  children: ReactElement
}) {
  return (
    <div className="ks-gs" data-specimen={name}>
      <p className="ks-gs-title kr-label">{title}</p>
      <div className="kr-page ks-gs-live">{children}</div>
      {note ? <p className="ks-gs-note">{note}</p> : null}
      <Listing label={`${name}, ${title}: React`} code={react} />
      <details className="ks-gs-html">
        <summary>HTML with the classes</summary>
        <Listing label={`${name}, ${title}: HTML`} code={markup(children)} />
      </details>
    </div>
  )
}

