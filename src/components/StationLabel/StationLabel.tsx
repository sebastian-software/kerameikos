import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react"
import { visuallyHidden } from "../../a11y.css"
import { cx } from "../../util"
import * as css from "./StationLabel.css"

export type StationLabelProps = {
  /** The numeral, such as "IV". Shown only; screen readers hear `spoken` instead. */
  numeral: ReactNode
  /** The station's name: "Written". */
  name: ReactNode
  /** What screen readers hear before the name, in place of the numeral: "Stop 4: ". */
  spoken: string
  /**
   * Where the line runs, as a CSS length from the label's left edge; the numeral is centered on
   * it. Negative when the line runs left of the text, as in the draft: `calc(-1 * var(--gap))`.
   */
  dock?: string
  /** `clay` on stone, `light` on the green. */
  tone?: "clay" | "light"
  /** Whether the reader has got here: a filled tag. A label not reached yet is drawn hollow. */
  reached?: boolean
  className?: string
} & Omit<ComponentPropsWithoutRef<"p">, "children">

const dockProperty = css.dock.replace(/^var\((--[^,)]+).*$/, "$1")

/**
 * The stop label: numeral and name in one tag, docked on a line that runs past the text. It fills
 * when the reader reaches it, in 0.45 s; with reduced motion it changes at once.
 */
export function StationLabel({ numeral, name, spoken, dock, tone = "clay", reached = true, className, style, ...rest }: StationLabelProps) {
  const docked = dock === undefined ? style : ({ ...style, [dockProperty]: dock } as CSSProperties)
  return (
    <p {...rest} className={cx(css.root, className)} style={docked}>
      <span className={cx(css.tag, css.state[reached ? tone : (`${tone}Hollow` as const)])}>
        <span className={css.numeral} aria-hidden="true">
          {numeral}
        </span>
        <span className={css.name}>
          <span className={visuallyHidden}>{spoken}</span>
          {name}
        </span>
      </span>
    </p>
  )
}
