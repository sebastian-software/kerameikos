// Types of the family's React components, written by hand beside index.js.
import type { CSSProperties, ComponentPropsWithoutRef, ElementType, ReactElement, ReactNode } from "react"

/** Own props plus those of the element or component given as `as`. */
type Polymorphic<E extends ElementType, Own = {}> = Own & { as?: E; className?: string } & Omit<
    ComponentPropsWithoutRef<E>,
    keyof Own | "as" | "className"
  >

/** A length for CSS: a number of pixels is not accepted, to keep sizes in rem. */
type Length = string

export declare function Wordmark<E extends ElementType = "span">(props: Polymorphic<E>): ReactElement

export interface LockupProps {
  /** The product name as it is written, such as "Tereon"; the lockup sets it in capitals. */
  name: ReactNode
  /** URL of the product's mark-small.svg. */
  mark: string
  /** URL of mark-small-on-dark.svg. With it the mark follows the page into dark mode. */
  markOnDark?: string
  /** The mark's height, 2rem by default. Name and gap follow it. */
  size?: Length
  style?: CSSProperties
}
/** A link when it has `href` or `as`, otherwise a span. */
export declare function Lockup<E extends ElementType = "a">(props: Polymorphic<E, LockupProps>): ReactElement

export declare function Eyebrow<E extends ElementType = "p">(
  props: Polymorphic<E, { tone?: "quiet" | "accent" }>,
): ReactElement

export declare function Headline<E extends ElementType = "h2">(
  props: Polymorphic<E, { level?: 1 | 2 | 3 | 4 | 5 | 6; size?: "headline" | "display" }>,
): ReactElement

export declare function Lede<E extends ElementType = "p">(props: Polymorphic<E>): ReactElement

export interface BandProps {
  tone?: "paper" | "parchment" | "mist"
  /** Sets the band in one scheme, whatever the page is in. */
  scheme?: "light" | "dark"
  /** False leaves the content at full width instead of the page measure. */
  wrap?: boolean
}
export declare function Band<E extends ElementType = "section">(props: Polymorphic<E, BandProps>): ReactElement

export interface BandHeaderProps extends Omit<ComponentPropsWithoutRef<"header">, "title"> {
  kicker?: ReactNode
  title: ReactNode
  lede?: ReactNode
  level?: 1 | 2 | 3 | 4 | 5 | 6
  size?: "headline" | "display"
  center?: boolean
  /** Goes to the headline, so that the band can point at it with aria-labelledby. */
  id?: string
}
export declare function BandHeader(props: BandHeaderProps): ReactElement

export interface GridProps {
  /** A fixed number of equal columns; without it the grid fits as many as `min` allows. */
  columns?: number
  /** The narrowest cell when the grid fits its columns itself, 12rem by default. */
  min?: Length
  style?: CSSProperties
}
export declare function Grid<E extends ElementType = "div">(props: Polymorphic<E, GridProps>): ReactElement

export declare function Rail<E extends ElementType = "aside">(
  props: Polymorphic<E, { tone?: "structural" | "emphasis" }>,
): ReactElement

export interface ActionProps {
  variant?: "primary" | "quiet"
  size?: "regular" | "small"
}
/** A link when it has `href` or `as`, otherwise a button. */
export declare function Action<E extends ElementType = "a">(props: Polymorphic<E, ActionProps>): ReactElement
export declare function Action(props: ActionProps & ComponentPropsWithoutRef<"button">): ReactElement

export declare function Badge<E extends ElementType = "span">(
  props: Polymorphic<E, { tone?: "quiet" | "accent" }>,
): ReactElement

export interface ListingProps extends ComponentPropsWithoutRef<"pre"> {
  /** The listing's text; children work as well. */
  code?: string
  /** Names the listing and makes it a region the keyboard can reach and scroll. */
  label?: string
}
export declare function Listing(props: ListingProps): ReactElement

export declare function Scheme<E extends ElementType = "div">(
  props: Polymorphic<E, { scheme: "light" | "dark" }>,
): ReactElement

export interface WorkshopProps extends ComponentPropsWithoutRef<"ul"> {
  /** URL of kerameikos/brands/sebastian-software.svg. */
  software: string
  /** URL of kerameikos/brands/sebastian-consulting.svg. */
  consulting: string
  /** Replaces the line under a logo, for another language. */
  texts?: { software?: ReactNode; consulting?: ReactNode }
}
export declare function Workshop(props: WorkshopProps): ReactElement
