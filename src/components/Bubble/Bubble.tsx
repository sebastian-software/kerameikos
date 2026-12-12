import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from "react"
import { cx } from "../../util"
import * as css from "./Bubble.css"
import { tips } from "./tips"

export type TermProps = {
  /** The `id` of the `Bubble` that explains this term. */
  bubble: string
  /** The term as it stands in the sentence. */
  children: ReactNode
  className?: string
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "type">

/**
 * A word in the text that a newcomer may not know: dotted underline and a "?" disc. It opens its
 * `Bubble` at its side, on hover after a moment, on keyboard focus and on tap; a click keeps it open.
 * Without script, or before it runs, a click opens the bubble as a native popover.
 */
export function Term({ bubble, children, className, ...rest }: TermProps) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const trigger = ref.current
    const target = document.getElementById(bubble)
    if (!trigger || !target) return
    return tips(trigger, target)
  }, [bubble])
  return (
    <button {...rest} ref={ref} type="button" className={cx(css.term, className)} popoverTarget={bubble}>
      {children}
    </button>
  )
}

export type BubbleProps = {
  /** Named by `Term`'s `bubble`. */
  id: string
  /** The term, as a small head over the explanation. */
  title: ReactNode
  /** The explanation: a paragraph or two, links allowed. */
  children: ReactNode
  /** For longer explanations: 38 rem instead of 24. */
  wide?: boolean
  /** The words of the close button, for a page in another language. */
  closeLabel?: string
  className?: string
}

/**
 * The explanation of a `Term`, on a slip of note paper. Place it outside the paragraph, for
 * example at the end of the section; it opens in the top layer next to its term.
 */
export function Bubble({ id, title, children, wide, closeLabel = "Close", className }: BubbleProps) {
  const titleId = `${id}-title`
  return (
    <div id={id} popover="auto" role="note" aria-labelledby={titleId} className={cx(css.bubble, wide && css.wide, className)}>
      <p className={css.title} id={titleId}>
        {title}
      </p>
      <div className={css.body}>{children}</div>
      <button
        type="button"
        className={css.close}
        popoverTarget={id}
        popoverTargetAction="hide"
        autoFocus
        data-kr-close=""
      >
        {closeLabel}
      </button>
    </div>
  )
}
