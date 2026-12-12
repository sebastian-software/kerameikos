import { globalStyle, style } from "@vanilla-extract/css"
import { media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// The sender band of the draft (rounds 8 and 9): on light stone above the footer, a sentence on
// who makes the product beside the two companies, each a logo on a white plate.

// The stone tile under a lighter wash than the page's own. The path is relative to this file.
const stone = 'url("../../assets/surfaces/stone.jpg") 0 0 / 34rem'

export const root = style({
  background: `linear-gradient(rgba(240, 233, 219, 0.5), rgba(240, 233, 219, 0.5)), ${stone}, ${vars.color.stone}`,
  color: vars.color.ink,
  padding: "clamp(2.6rem, 6vw, 4rem) 6%",
  borderTop: "1px solid rgba(22, 36, 47, 0.14)",
})

export const inner = style({
  maxWidth: "68.4rem",
  marginInline: "auto",
  display: "grid",
  gridTemplateColumns: "minmax(0, 40fr) minmax(0, 46fr)",
  columnGap: "8%",
  alignItems: "start",
  "@media": { [media.narrow]: { display: "block" } },
})

export const statement = style({
  margin: 0,
  maxWidth: "26rem",
  font: `${vars.weight.regular} ${vars.step["1"]}/1.45 ${vars.font.voice}`,
})

export const who = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "1.6rem 2.4rem",
  fontSize: vars.step["-1"],
  lineHeight: 1.5,
  "@media": { [media.narrow]: { marginTop: "1.8rem", gridTemplateColumns: "minmax(0, 1fr)" } },
})

globalStyle(`${who} p`, { margin: "0.7rem 0 0" })

export const plate = style({
  display: "inline-block",
  padding: "0.75rem 1rem",
  borderRadius: vars.radius.plate,
  background: "#fff",
  boxShadow: vars.shadow.plate,
  selectors: { "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" } },
})

export const logo = style({ display: "block", height: "1.9rem", width: "auto" })
