import { createVar, style, styleVariants } from "@vanilla-extract/css"
import { media, still } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// The stop label of the draft: one tag with the numeral and the name, docked on a line that runs
// past the text. The numeral's cell sits centered on the line; the tag reaches into the text column.

/** Where the line runs, from the label's left edge; negative to the left of the text. */
export const dock = createVar()
/** Half the numeral cell, so that its center sits on the line. */
const half = createVar()

export const root = style({
  vars: { [dock]: "0px", [half]: "1.35rem" },
  position: "relative",
  display: "flex",
  alignItems: "center",
  minHeight: "2.6rem",
  margin: "0 0 0.95rem",
  "@media": { [media.narrow]: { vars: { [half]: "1.15rem" } } },
})

export const tag = style({
  position: "relative",
  left: `calc(${dock} - ${half})`,
  display: "inline-flex",
  alignItems: "stretch",
  borderRadius: vars.radius.tag,
  font: `${vars.weight.regular} ${vars.step["0"]}/1 ${vars.font.inscription}`,
  textTransform: "uppercase",
  letterSpacing: vars.caps.stopName,
  "@media": {
    [media.narrow]: { fontSize: vars.step["-1"] },
    [media.motionOk]: {
      transition: `background-color ${vars.motion.reach} ${vars.motion.ease}, color ${vars.motion.reach} ${vars.motion.ease}, box-shadow ${vars.motion.reach} ${vars.motion.ease}`,
    },
  },
  selectors: { [still]: { transition: "none" } },
})

const divider = createVar()

export const numeral = style({
  display: "grid",
  placeItems: "center",
  width: `calc(2 * ${half})`,
  padding: "0.66rem 0 0.52rem",
  letterSpacing: "0.05em",
  borderRight: `1.5px solid ${divider}`,
  "@media": {
    [media.motionOk]: { transition: `border-color ${vars.motion.reach} ${vars.motion.ease}` },
  },
  selectors: { [still]: { transition: "none" } },
})

export const name = style({
  padding: "0.66rem 1.05rem 0.52rem 0.9rem",
  "@media": { [media.narrow]: { paddingInline: "0.75rem 0.9rem" } },
})

// Reached: a filled tag. Not reached yet: hollow, the line's color drawn inside its edge. On stone
// the tag is clay; on the green it is light paper.
export const state = styleVariants({
  clay: {
    vars: { [divider]: "rgba(255, 245, 232, 0.45)" },
    background: vars.texture.clay,
    color: "#fff5e8",
    boxShadow: vars.shadow.tag,
  },
  clayHollow: {
    vars: { [divider]: vars.color.clayLine },
    background: vars.color.stone,
    color: vars.color.clayDeep,
    boxShadow: `inset 0 0 0 2.2px ${vars.color.clayLine}`,
  },
  light: {
    vars: { [divider]: "rgba(44, 58, 37, 0.4)" },
    background: "#f4efe1",
    color: vars.color.greenDeep,
    boxShadow: "0 9px 14px -10px rgba(0, 0, 0, 0.7)",
  },
  lightHollow: {
    vars: { [divider]: vars.color.greenLight },
    background: vars.color.greenDeep,
    color: vars.color.greenLight,
    boxShadow: `inset 0 0 0 2.2px ${vars.color.greenLight}`,
  },
})
