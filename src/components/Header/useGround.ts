import { useEffect, type RefObject } from "react"

/** True in Safari and every other browser on iOS, and nowhere else. `Header.css.ts` asks the same. */
export const IOS = "(-webkit-touch-callout: none)"

/** A computed color without transparency: `rgb(…)`, or a newer notation without an alpha share. */
const isOpaque = (color: string) => color !== "transparent" && !color.startsWith("rgba(") && !color.includes("/")

/** Whether an element, or something around it, is fixed to the window, such as the header itself. */
function isFixed(element: Element): boolean {
  for (let at: Element | null = element; at; at = at.parentElement) {
    if (getComputedStyle(at).position === "fixed") return true
  }
  return false
}

/**
 * The color of the ground at a height in the window: the topmost opaque background that runs across
 * the whole page. A card stops short of the edges, on a phone by its margins alone, and what is
 * fixed to the window is skipped.
 */
export function groundAt(y: number): string | undefined {
  const width = document.documentElement.clientWidth
  for (const element of document.elementsFromPoint(width / 2, y)) {
    const { backgroundColor } = getComputedStyle(element)
    if (isOpaque(backgroundColor) && element.getBoundingClientRect().width > width - 1 && !isFixed(element)) return backgroundColor
  }
  return undefined
}

/**
 * On iOS, gives the veil the color of the ground the reader has scrolled to. It reads the ground at
 * the veil's middle, behind the header's bar, so the color changes while the edge between two
 * grounds is out of sight. Elsewhere the veil is a blur and needs no color.
 */
export function useGround(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const veil = ref.current
    if (!veil || !CSS.supports(IOS)) return
    let frame = 0
    const update = () => {
      frame = 0
      const ground = groundAt(veil.offsetHeight / 2) ?? ""
      if (veil.style.backgroundColor !== ground) veil.style.backgroundColor = ground
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    // Another page of the site, a late image, or a turned phone moves the grounds without a scroll.
    const resized = new ResizeObserver(schedule)
    resized.observe(document.body)
    return () => {
      window.removeEventListener("scroll", schedule)
      resized.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
      veil.style.removeProperty("background-color")
    }
  }, [ref])
}
