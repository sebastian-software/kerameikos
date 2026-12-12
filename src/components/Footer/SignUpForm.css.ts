import { style } from "@vanilla-extract/css"
import { media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// The sign-up form of the draft's round 12, for the footer's slot: a label over a field and an
// outlined button, and a line that says what happened.

export const head = style({
  margin: "0 0 0.55rem",
  font: `${vars.weight.medium} ${vars.step["-2"]}/1.3 ${vars.font.information}`,
  letterSpacing: vars.caps.label,
  textTransform: "uppercase",
  color: vars.surface.label,
})

export const closed = style({ margin: 0, color: vars.surface.inkSoft })

export const label = style({ display: "block", marginBottom: "0.35rem", color: vars.surface.link })

export const row = style({
  display: "flex",
  gap: "0.6rem",
  alignItems: "stretch",
  "@media": { [media.tiny]: { flexDirection: "column" } },
})

export const field = style({
  flex: "1 1 auto",
  minWidth: 0,
  minHeight: "2.75rem",
  padding: "0.5rem 0.75rem",
  font: `${vars.weight.regular} ${vars.step["-1"]}/1.3 ${vars.font.information}`,
  color: vars.color.ink,
  background: "#f7f0e1",
  border: "1.5px solid #f7f0e1",
  borderRadius: vars.radius.hair,
  selectors: {
    '&[aria-invalid="true"]': { borderColor: vars.color.clayLight, boxShadow: `inset 0 0 0 2px ${vars.color.clay}` },
    "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" },
  },
})

export const button = style({
  flex: "none",
  minHeight: "2.75rem",
  padding: "0.5rem 1.1rem",
  font: `${vars.weight.medium} ${vars.step["-1"]}/1.3 ${vars.font.information}`,
  color: vars.surface.link,
  background: "none",
  border: "1.5px solid rgba(241, 236, 221, 0.62)",
  borderRadius: vars.radius.hair,
  cursor: "pointer",
  selectors: {
    "&:hover": { color: vars.surface.linkHover, borderColor: vars.surface.linkHover },
    "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" },
  },
  "@media": { [media.tiny]: { alignSelf: "flex-start" } },
})

// The draft hides the empty line with `display: none`, which takes the live region out of the
// accessibility tree, so screen readers may miss what it says next. An empty paragraph has no
// height; dropping its margin looks the same and keeps the region in place.
export const message = style({
  margin: "0.6rem 0 0",
  color: vars.surface.link,
  selectors: { "&:empty": { margin: 0 } },
})

export const error = style({ color: vars.color.clayLight })
