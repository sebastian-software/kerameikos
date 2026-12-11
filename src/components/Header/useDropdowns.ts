import { useEffect, type RefObject } from "react"

/**
 * The header's menus are native `<details>`, so they open and close by keyboard and without
 * JavaScript. With it, a click outside closes them, Escape closes the open one and returns focus to
 * its summary, and opening one closes the other (as `<details name>` does where supported).
 */
export function useDropdowns(container: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = container.current
    if (!root) return
    const drops = () => [...root.querySelectorAll<HTMLDetailsElement>("details")]

    const onClick = (event: MouseEvent) => {
      for (const drop of drops()) if (drop.open && !drop.contains(event.target as Node)) drop.open = false
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      for (const drop of drops()) {
        if (!drop.open) continue
        drop.open = false
        drop.querySelector("summary")?.focus()
      }
    }
    const onToggle = (event: Event) => {
      const opened = event.target as HTMLDetailsElement
      if (opened.open) for (const drop of drops()) if (drop !== opened) drop.open = false
    }

    document.addEventListener("click", onClick)
    document.addEventListener("keydown", onKey)
    root.addEventListener("toggle", onToggle, true)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("keydown", onKey)
      root.removeEventListener("toggle", onToggle, true)
    }
  }, [container])
}
