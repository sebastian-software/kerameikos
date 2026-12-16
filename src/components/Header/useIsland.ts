import { useEffect, type RefObject } from "react"

/** How far a page scrolls while the bold island shrinks to the compact one, in CSS pixels. */
export const ISLAND_SHRINK = 80

/**
 * How open the bold island is at a scroll position: 1 at the top, 0 from `ISLAND_SHRINK` pixels
 * down, and the same share in between whichever way the reader scrolls. Under reduced motion it
 * is one of the two sizes, switched halfway.
 */
export function islandOpen(scrollY: number, still = false): number {
  const share = Math.min(Math.max(1 - scrollY / ISLAND_SHRINK, 0), 1)
  return Math.round((still ? Math.round(share) : share) * 1000) / 1000
}

/**
 * Keeps the bold island as open as the scroll position says, by setting `property` on it once a
 * frame while the page scrolls. There is no timed transition: scrolling back up grows it along
 * the same path. `prefers-reduced-motion` and `data-kr-motion="still"` on an ancestor switch it.
 */
export function useIsland(ref: RefObject<HTMLElement | null>, bold: boolean, property: string): void {
  useEffect(() => {
    const element = ref.current
    if (!bold || !element) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    const update = () => {
      frame = 0
      const still = reduced.matches || element.closest('[data-kr-motion="still"]') !== null
      element.style.setProperty(property, String(islandOpen(window.scrollY, still)))
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    reduced.addEventListener("change", update)
    return () => {
      window.removeEventListener("scroll", schedule)
      reduced.removeEventListener("change", update)
      if (frame) window.cancelAnimationFrame(frame)
      element.style.removeProperty(property)
    }
  }, [ref, bold, property])
}
