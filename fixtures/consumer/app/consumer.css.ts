// A site's own Vanilla Extract styles can read the tokens through `vars`.
import { style } from "@vanilla-extract/css"
import { vars } from "kerameikos/ui"

export const inscription = style({
  margin: 0,
  font: `400 ${vars.step["6"]}/1.15 ${vars.font.inscription}`,
  letterSpacing: vars.tracking.inscription,
  textTransform: "uppercase",
  color: vars.surface.ink,
})
