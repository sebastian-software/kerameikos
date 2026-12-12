import { style, styleVariants } from "@vanilla-extract/css"
import { vars } from "../../tokens/vars.css"

// The draft's signposts: a link at the spot where the question comes up, led by an arrow that
// says where it goes: on in the page, out to another site, or back up.

export const root = style({
  position: "relative",
  display: "inline-block",
  paddingLeft: "1.5em",
  font: `${vars.weight.medium} ${vars.step["-1"]}/1.4 ${vars.font.information}`,
  color: vars.surface.sign,
  textDecoration: "underline",
  textDecorationColor: vars.surface.signLine,
  textDecorationThickness: "1.5px",
  textUnderlineOffset: "0.24em",
  selectors: {
    "&:hover": { color: vars.surface.signHover, textDecorationColor: "currentColor" },
    "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" },
    "&::before": {
      position: "absolute",
      left: 0,
      top: "-0.14em",
      font: `${vars.weight.regular} 1.2em/1.4 ${vars.font.information}`,
    },
  },
})

// The arrow is decoration: its alternative text is empty, so it is not read. Browsers without
// alternative text for generated content take the first value.
export const direction = styleVariants({
  on: { selectors: { "&::before": { content: ['"→"', '"→" / ""'] } } },
  out: { selectors: { "&::before": { content: ['"↗"', '"↗" / ""'] } } },
  back: { selectors: { "&::before": { content: ['"↑"', '"↑" / ""'] } } },
})

/** A row of signposts. */
export const row = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "0.3111rem 1.5111rem",
  margin: "0.8889rem 0 0",
  padding: 0,
  listStyle: "none",
})
