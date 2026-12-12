// Bubbles sit at their trigger like tooltips: they open on hover (after a moment), on keyboard focus
// and on tap; a click pins one until Escape or a click elsewhere. The way from the trigger into the
// bubble does not count as leaving, because bubbles hold links. A port of the draft's script; without
// it, the bubbles stay native click popovers.

type Pair = { trigger: HTMLButtonElement; bubble: HTMLElement }

const HOVER_DELAY = 120
const LEAVE_DELAY = 200
const MARGIN = 10
const GAP = 9

let open: Pair | null = null
let pinned = false
let timerIn = 0
let timerOut = 0
let lastY = 0
let quiet = false
let attached = 0

const focusables = (bubble: HTMLElement) =>
  Array.from(bubble.querySelectorAll<HTMLElement>("a[href], button")).filter((element) => element.offsetParent !== null)

function hide(refocus: boolean) {
  if (!open) return
  const { trigger, bubble } = open
  open = null
  pinned = false
  bubble.removeAttribute("data-kr-pinned")
  trigger.setAttribute("aria-expanded", "false")
  try {
    bubble.hidePopover()
  } catch {
    // already closed
  }
  if (refocus && document.activeElement !== trigger) {
    quiet = true
    trigger.focus()
  }
}

function place({ trigger, bubble }: Pair) {
  const rect = trigger.getBoundingClientRect()
  const width = document.documentElement.clientWidth
  const height = window.innerHeight
  bubble.style.setProperty("--kr-bh", `${Math.max(160, height - 2 * MARGIN)}px`)
  const w = bubble.offsetWidth
  const h = bubble.offsetHeight
  const x = Math.min(Math.max(MARGIN, rect.left), width - w - MARGIN)
  let y = rect.bottom + GAP
  if (y + h > height - MARGIN) {
    const above = rect.top - GAP - h
    y = above >= MARGIN ? above : Math.max(MARGIN, height - h - MARGIN)
  }
  bubble.style.setProperty("--kr-bx", `${Math.round(x)}px`)
  bubble.style.setProperty("--kr-by", `${Math.round(y)}px`)
}

function show(pair: Pair, pin: boolean) {
  if (open && open.trigger !== pair.trigger) hide(false)
  pinned = pin
  pair.bubble.toggleAttribute("data-kr-pinned", pin)
  open = pair
  pair.trigger.setAttribute("aria-expanded", "true")
  try {
    if (!pair.bubble.matches(":popover-open")) pair.bubble.showPopover()
  } catch {
    // not in the document
  }
  place(pair)
  lastY = window.scrollY
}

function later() {
  window.clearTimeout(timerOut)
  timerOut = window.setTimeout(() => {
    if (!open || pinned) return
    const { trigger, bubble } = open
    const active = document.activeElement
    if (
      bubble.matches(":hover") ||
      trigger.matches(":hover") ||
      bubble.contains(active) ||
      (active === trigger && trigger.matches(":focus-visible"))
    )
      return
    hide(false)
  }, LEAVE_DELAY)
}

const onKey = (event: KeyboardEvent) => {
  if (event.key === "Escape" && open) hide(true)
}
const onPointer = (event: Event) => {
  const target = event.target as Node
  if (open && !open.trigger.contains(target) && !open.bubble.contains(target)) hide(false)
}
const onScroll = () => {
  if (open && Math.abs(window.scrollY - lastY) > 24) hide(false)
}
const onResize = () => {
  if (open) hide(false)
}

function listen(on: boolean) {
  const method = on ? "addEventListener" : "removeEventListener"
  document[method]("keydown", onKey as EventListener)
  document[method]("pointerdown", onPointer, { passive: true } as AddEventListenerOptions)
  document[method]("touchstart", onPointer, { passive: true } as AddEventListenerOptions)
  window[method]("scroll", onScroll, { passive: true } as AddEventListenerOptions)
  window[method]("resize", onResize)
}

/**
 * Turns a trigger and its popover into a tooltip pair; returns the undo. Does nothing where the
 * browser has no popovers.
 */
export function tips(trigger: HTMLButtonElement, bubble: HTMLElement): () => void {
  if (!("showPopover" in HTMLElement.prototype)) return () => {}
  const pair: Pair = { trigger, bubble }
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  const close = bubble.querySelector<HTMLButtonElement>("[data-kr-close]")

  bubble.setAttribute("popover", "manual")
  bubble.setAttribute("data-kr-tips", "")
  trigger.removeAttribute("popovertarget")
  trigger.setAttribute("aria-controls", bubble.id)
  trigger.setAttribute("aria-expanded", "false")
  close?.removeAttribute("autofocus")
  close?.removeAttribute("popovertarget")

  const listeners: Array<[EventTarget, string, EventListener]> = [
    [
      trigger,
      "click",
      (event) => {
        event.preventDefault()
        if (open?.trigger === trigger && pinned) hide(true)
        else show(pair, true)
      },
    ],
    [
      trigger,
      "focus",
      () => {
        if (quiet) {
          quiet = false
          return
        }
        if (trigger.matches(":focus-visible")) show(pair, false)
      },
    ],
    [trigger, "blur", later],
    [
      trigger,
      "keydown",
      (event) => {
        // Tab from the open trigger moves into the bubble, to its first link or button.
        if ((event as KeyboardEvent).key !== "Tab" || (event as KeyboardEvent).shiftKey || open?.trigger !== trigger) return
        const first = focusables(bubble)[0]
        if (first) {
          event.preventDefault()
          first.focus()
        }
      },
    ],
    [bubble, "pointerenter", () => window.clearTimeout(timerOut)],
    [bubble, "pointerleave", later],
    [bubble, "focusin", () => window.clearTimeout(timerOut)],
    [bubble, "focusout", later],
    [
      bubble,
      "keydown",
      (event) => {
        // Tab past the bubble's last control, or Shift+Tab before its first, returns to the trigger.
        const key = event as KeyboardEvent
        if (key.key !== "Tab") return
        const all = focusables(bubble)
        const active = document.activeElement
        if ((!key.shiftKey && active === all[all.length - 1]) || (key.shiftKey && active === all[0])) {
          event.preventDefault()
          trigger.focus()
        }
      },
    ],
    [
      bubble,
      "click",
      (event) => {
        if ((event.target as Element).closest("a")) hide(false)
      },
    ],
  ]
  if (close) listeners.push([close, "click", () => hide(true)])
  if (canHover) {
    listeners.push(
      [
        trigger,
        "pointerenter",
        () => {
          window.clearTimeout(timerOut)
          window.clearTimeout(timerIn)
          timerIn = window.setTimeout(() => {
            if (open?.trigger !== trigger) show(pair, false)
          }, HOVER_DELAY)
        },
      ],
      [
        trigger,
        "pointerleave",
        () => {
          window.clearTimeout(timerIn)
          later()
        },
      ],
    )
  }

  for (const [target, type, listener] of listeners) target.addEventListener(type, listener)
  if (attached++ === 0) listen(true)

  return () => {
    if (open?.trigger === trigger) hide(false)
    for (const [target, type, listener] of listeners) target.removeEventListener(type, listener)
    if (--attached === 0) listen(false)
    bubble.setAttribute("popover", "auto")
    bubble.removeAttribute("data-kr-tips")
    trigger.setAttribute("popovertarget", bubble.id)
    trigger.removeAttribute("aria-expanded")
    close?.setAttribute("popovertarget", bubble.id)
    close?.setAttribute("autofocus", "")
  }
}
