import { globalStyle, style } from "@vanilla-extract/css"
import { media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// The footer of the draft's rounds 9 and 12, in two zones: the links on the dark green, the
// closing line on wax brown. The grounds come from `surface.forestDark` and `surface.wax`.

export const root = style({ fontSize: vars.step["-1"] })

globalStyle(`${root} a`, { color: vars.surface.link, textDecorationColor: vars.surface.rule })
globalStyle(`${root} a:hover`, { color: vars.surface.linkHover })
globalStyle(`${root} a:focus-visible`, { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" })

export const main = style({
  maxWidth: vars.layout.page,
  marginInline: "auto",
  padding: "clamp(2.6rem, 5vw, 3.6rem) 6% clamp(2.4rem, 4.6vw, 3.2rem)",
  display: "grid",
  columnGap: "6%",
  alignItems: "start",
  "@media": { [media.narrow]: { display: "block", paddingInline: vars.layout.edge } },
})

export const brand = style({})

globalStyle(`${brand} > p`, { margin: "0 0 0.5rem", maxWidth: "27rem" })

// A flex box, so that the lockup inside adds no line box of its own.
export const lockup = style({ display: "flex", marginBottom: "1rem" })

export const family = style({ fontSize: vars.step["-2"], lineHeight: 1.55, color: vars.surface.inkSoft })

// The draft writes 0.35rem 0 0.7rem, but a later rule for every paragraph of the footer wins;
// this is the margin it shows.
export const head = style({
  margin: "0 0 0.2667rem",
  font: `${vars.weight.medium} ${vars.step["-2"]}/1.3 ${vars.font.information}`,
  letterSpacing: vars.caps.label,
  textTransform: "uppercase",
  color: vars.surface.label,
})

export const column = style({
  "@media": { [media.narrow]: { marginTop: "1.8rem" } },
})

export const list = style({ listStyle: "none", margin: 0, padding: 0 })

export const item = style({ padding: "0.2rem 0" })

export const link = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.45rem",
  textDecoration: "none",
  selectors: { "&:hover": { textDecoration: "underline" } },
})

globalStyle(`${link} svg`, { flex: "none", width: "1.05rem", height: "1.05rem" })

export const note = style({ fontSize: vars.step["-2"], color: vars.surface.inkSoft })

/** The slot for a sign-up form, under the product line. */
export const slot = style({
  marginTop: "1.7rem",
  maxWidth: "24rem",
  "@media": { [media.narrow]: { maxWidth: "26rem" }, print: { display: "none" } },
})

export const base = style({ fontSize: vars.step["-2"] })

export const baseInner = style({
  maxWidth: vars.layout.page,
  marginInline: "auto",
  padding: "0.95rem 6% 1.05rem",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "baseline",
  gap: "0.3rem 2rem",
  "@media": { [media.narrow]: { paddingInline: vars.layout.edge } },
})

globalStyle(`${baseInner} > p`, { marginBlock: 0 })

export const legal = style({ display: "flex", flexWrap: "wrap", gap: "0 1.4rem" })

export const built = style({
  marginLeft: "auto",
  "@media": { [media.narrow]: { marginLeft: 0, flexBasis: "100%" } },
})
