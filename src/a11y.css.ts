import { style } from "@vanilla-extract/css"

/** Read by screen readers, not shown. */
export const visuallyHidden = style({
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
})

/** The focus ring of the draft: 3 px in the ground's focus color, 3 px away. */
export const focusRing = style({
  selectors: {
    "&:focus-visible": { outline: `3px solid var(--kr-surface-focus)`, outlineOffset: "3px" },
  },
})
