import { createVar, globalStyle, style } from "@vanilla-extract/css"
import { media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// The paper slips of the draft's stop XI: cards that lie on the stone, each tilted a little, in a
// grid of four, two on phones.

/** The grid sits in a size container, so that its gap follows the width it has (cqw). */
export const frame = style({ containerType: "inline-size" })

export const list = style({
  listStyle: "none",
  margin: 0,
  padding: "0.4rem 0 0",
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: "1.7rem 2.4cqw",
  "@media": {
    [media.tight]: { gap: "1.6rem 1.4cqw" },
    [media.narrow]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  },
})

const tilt = createVar()

export const card = style({
  vars: { [tilt]: "0deg" },
  position: "relative",
  padding: "1.15rem 1.2rem 1.1rem",
  fontSize: vars.step["-1"],
  lineHeight: 1.5,
  color: vars.color.ink,
  background: vars.texture.paper,
  boxShadow: vars.shadow.card,
  transformOrigin: "50% 0",
  rotate: tilt,
  selectors: {
    // Each slip lies a little differently.
    [`${list} > &:nth-child(odd)`]: { vars: { [tilt]: "-0.9deg" } },
    [`${list} > &:nth-child(even)`]: { vars: { [tilt]: "0.7deg" } },
    [`${list} > &:nth-child(3n)`]: { vars: { [tilt]: "1.3deg" } },
  },
})

globalStyle(`${card} p`, { margin: 0 })

export const name = style({
  margin: "0 0 0.3rem",
  font: `${vars.weight.semibold} ${vars.step["0"]}/1.25 ${vars.font.information}`,
})

globalStyle(`${name} a`, { color: vars.color.clayDeep, textDecorationColor: "rgba(138, 61, 34, 0.4)" })
globalStyle(`${name} a:hover`, { color: vars.color.ink })

export const marker = style({
  font: `${vars.weight.medium} ${vars.step["-2"]}/1.3 ${vars.font.information}`,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  selectors: { [`${card} &`]: { marginTop: "0.6rem" } },
})

globalStyle(`${marker} a`, { color: vars.color.clayDeep, textDecoration: "none" })
globalStyle(`${marker} a:hover`, { textDecoration: "underline" })
globalStyle(`${marker} a::before`, {
  content: '""',
  display: "inline-block",
  width: "0.55em",
  height: "0.55em",
  marginRight: "0.5em",
  borderRadius: "50%",
  background: vars.color.clay,
  verticalAlign: "0.05em",
})
