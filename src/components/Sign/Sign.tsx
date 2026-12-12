import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react"
import { cx } from "../../util"
import * as css from "./Sign.css"

export type SignProps = {
  href: string
  children: ReactNode
  /** Where it leads: `on` in the page or the site (→), `out` to another site (↗), `back` up (↑). */
  direction?: keyof typeof css.direction
  /** The link element, for a router's own link. */
  linkAs?: ElementType
  className?: string
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children">

/** A signpost: an arrow link at the spot where the question comes up. Its color follows the ground. */
export function Sign({ href, children, direction = "on", linkAs, className, ...rest }: SignProps) {
  const Link: ElementType = linkAs ?? "a"
  return (
    <Link {...rest} href={href} className={cx(css.root, css.direction[direction], className)}>
      {children}
    </Link>
  )
}

/** Signposts in a row that wraps. */
export function Signs({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(css.row, className)}>{children}</p>
}
