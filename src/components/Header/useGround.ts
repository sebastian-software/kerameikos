import { useEffect, type RefObject } from "react"

/** True in Safari and every other browser on iOS, and nowhere else. `Header.css.ts` asks the same. */
export const IOS = "(-webkit-touch-callout: none)"

/**
 * How far ahead the veil's color is chosen, in milliseconds. Safari takes that long to show it: a
 * few frames until the page hears of the scroll and Safari of the color, and then a fade of 0.1 s
 * that a page can't turn off. A page flicked at 3000 px a second moves on by 360 px meanwhile.
 */
const LEAD = 120
/** The speed is taken over this many milliseconds, so a single uneven frame doesn't sway it. */
const MEMORY = 60

/** One stretch of the page's ground, in pixels from the page's top. */
export type Ground = { top: number; bottom: number; color: string }
/** Where the page stood at a moment. */
export type Mark = { time: number; y: number }

/** A computed color without transparency: `rgb(…)`, or a newer notation without an alpha share. */
const isOpaque = (color: string) => color !== "transparent" && !color.startsWith("rgba(") && !color.includes("/")

/**
 * The page's grounds, from the bottom layer up: every opaque background that runs across the whole
 * page. A card stops short of the edges, on a phone by its margins alone, and so does everything in
 * it. What is fixed to the window, such as the header, is skipped.
 */
export function readGrounds(): Ground[] {
  const width = document.documentElement.clientWidth
  const grounds: Ground[] = []
  const visit = (element: Element) => {
    const box = element.getBoundingClientRect()
    // No width at all can also be `display: contents`, whose children may well run across.
    if (box.width > 0 && box.width <= width - 1) return
    const { backgroundColor, display, position } = getComputedStyle(element)
    if (display === "none" || position === "fixed") return
    if (box.height > 0 && isOpaque(backgroundColor)) {
      grounds.push({ top: box.top + window.scrollY, bottom: box.bottom + window.scrollY, color: backgroundColor })
    }
    for (const child of element.children) visit(child)
  }
  visit(document.documentElement)
  return grounds
}

/** The color of the topmost ground at a height on the page. */
export function groundAt(grounds: Ground[], y: number): string | undefined {
  for (let i = grounds.length - 1; i >= 0; i--) {
    const { top, bottom, color } = grounds[i]!
    if (top <= y && y < bottom) return color
  }
  return undefined
}

/** Where the page will be once Safari shows the color, if it keeps its speed. */
export function aheadOf(marks: Mark[]): number {
  const first = marks[0]!
  const last = marks[marks.length - 1]!
  return last.time > first.time ? last.y + ((last.y - first.y) / (last.time - first.time)) * LEAD : last.y
}

/**
 * Keeps the veil on the color of the ground beneath it. It takes the ground at the veil's middle,
 * behind the header's bar, so the color changes while the edge between two grounds is out of sight.
 */
export function followGround(veil: HTMLElement): () => void {
  let frame = 0
  let grounds: Ground[] | undefined
  let middle = 0
  let marks: Mark[] = []

  const update = (time: number) => {
    frame = 0
    if (!grounds) {
      grounds = readGrounds()
      middle = veil.offsetHeight / 2
    }
    const y = window.scrollY
    const last = marks[marks.length - 1]
    // A jump, such as to an anchor, has no speed.
    if (last && Math.abs(y - last.y) > window.innerHeight) marks = []
    marks.push({ time, y })
    marks = marks.filter((mark) => mark.time >= time - MEMORY)

    const end = document.documentElement.scrollHeight - window.innerHeight
    const ground = groundAt(grounds, Math.max(0, Math.min(aheadOf(marks), end)) + middle) ?? ""
    if (veil.style.backgroundColor !== ground) veil.style.backgroundColor = ground
    // Goes on until the page rests, so a color chosen for a scroll that stopped short is taken back.
    if (marks.some((mark) => mark.y !== y)) schedule()
  }
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update)
  }
  const scrolled = () => {
    // The grounds can move without the page's size, so every new scroll reads them once.
    if (!frame) grounds = undefined
    schedule()
  }
  // Another page of the site, a late image, or a turned phone moves the grounds.
  const resized = new ResizeObserver(() => {
    grounds = undefined
    schedule()
  })

  window.addEventListener("scroll", scrolled, { passive: true })
  resized.observe(document.body)
  schedule()
  return () => {
    window.removeEventListener("scroll", scrolled)
    resized.disconnect()
    if (frame) window.cancelAnimationFrame(frame)
    veil.style.removeProperty("background-color")
  }
}

/** On iOS, gives the veil the color of the ground. Elsewhere the veil is a blur and needs no color. */
export function useGround(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => (ref.current && CSS.supports(IOS) ? followGround(ref.current) : undefined), [ref])
}
