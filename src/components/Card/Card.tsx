import type { ElementType, ReactNode } from "react"
import { cx } from "../../util"
import * as css from "./Card.css"

export type CardProps = {
  /** The card's name, a link where `href` is given. */
  title: ReactNode
  href?: string
  /** The heading level of the name; 3 by default. */
  level?: 2 | 3 | 4 | 5 | 6
  /** One or two sentences. */
  children: ReactNode
  /** A small mark under the text that leads elsewhere, such as "timed at stop II". */
  marker?: { label: ReactNode; href: string }
  /** The link element, for a router's own link. */
  linkAs?: ElementType
  className?: string
}

/**
 * A paper slip that lies on the stone: a name, a sentence or two, and an optional marker. It is
 * an item of `Cards`, where each slip lies tilted a little differently.
 */
export function Card({ title, href, level = 3, children, marker, linkAs, className }: CardProps) {
  const Heading = `h${level}` as ElementType
  const Link: ElementType = linkAs ?? "a"
  return (
    <li className={cx(css.card, className)}>
      <Heading className={css.name}>{href ? <Link href={href}>{title}</Link> : title}</Heading>
      {typeof children === "string" ? <p>{children}</p> : children}
      {marker && (
        <p className={css.marker}>
          <Link href={marker.href}>{marker.label}</Link>
        </p>
      )}
    </li>
  )
}

/** The slips in a grid: four across, two on phones. */
export function Cards({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx(css.frame, className)}>
      <ul className={css.list}>{children}</ul>
    </div>
  )
}
