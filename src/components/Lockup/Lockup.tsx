import type { ComponentPropsWithoutRef, ElementType } from "react"
import { cx } from "../../util"
import * as css from "./Lockup.css"

export type LockupProps = {
  /** The product's name. It is the lockup's text, or the wordmark image's alternative text. */
  name: string
  /** The emblem's URL: the mark with its paper disc (`mark-on-dark.svg`), as the draft uses it. */
  emblem: string
  /**
   * The URL of an outlined wordmark (the name cut from the lockup). Without it, the name is set
   * as live text in Cinzel Hellenic at the same proportions, which the style guide prefers.
   */
  wordmark?: string
  /** `header` sizes it for the page header, smaller on phones; `footer` for the footer. */
  size?: keyof typeof css.size
  /** Makes the lockup a link. */
  href?: string
  /** The link element, for a router's own link; it receives `href`, `className` and `aria-label`. */
  linkAs?: ElementType
  /** The link's accessible name, such as "Palamedes, home". Defaults to the name. */
  label?: string
  className?: string
} & Omit<ComponentPropsWithoutRef<"a">, "children" | "href">

/** Emblem and wordmark as one unit, a link home where it has `href`. */
export function Lockup({ name, emblem, wordmark, size = "header", href, linkAs, label, className, ...rest }: LockupProps) {
  const Element: ElementType = href === undefined ? "span" : (linkAs ?? "a")
  const linked = href !== undefined
  return (
    <Element
      {...rest}
      {...(linked ? { href, "aria-label": label ?? name } : {})}
      className={cx(css.root, css.size[size], className)}
    >
      <img className={cx(css.emblemImage, size === "header" && css.seal)} src={emblem} alt="" width={240} height={240} decoding="async" />
      {wordmark ? (
        <img className={css.wordmarkImage} src={wordmark} alt={linked ? "" : name} decoding="async" />
      ) : (
        <span className={css.wordmarkText} aria-hidden={linked || undefined}>
          {name}
        </span>
      )}
    </Element>
  )
}
