/**
 * The page ground, for a site that builds its whole page from these components: the fluid root
 * font size of the Sebastian Software sites, the stone ground, the information face, and a visible
 * focus. It styles `html` and `body`, so it ships as a stylesheet of its own
 * (`kerameikos/ui/page.css`) that a site opts into, after `kerameikos/ui.css`, whose tokens it
 * reads. It names them as plain custom properties so the tokens are not declared twice.
 */

const token = (name: string) => `var(--kr-${name})`
import { globalStyle } from "@vanilla-extract/css"

// 16 px on small phones, 17 px at 400 px, 18 px from large phones to laptops, up to 20 px on large
// monitors that are also wide. Relative to the reader's default font size.
globalStyle("html", {
  fontSize:
    "min(calc(1rem + clamp(0rem, -0.5625rem + 2.5svmin, 0.125rem) + clamp(0rem, -0.5rem + 0.7813svmin, 0.125rem)), clamp(1.125rem, 1rem + 0.1563vw, 1.25rem))",
  WebkitTextSizeAdjust: "100%",
  overflowX: "clip",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
})

globalStyle("body", {
  margin: 0,
  overflowX: "clip",
  color: token("surface-ink"),
  font: `${token("weight-regular")} ${token("step-0")}/${token("line-height-body")} ${token("font-information")}`,
  background: token("surface-ground"),
})

globalStyle("*, *::before, *::after", { boxSizing: "border-box" })
globalStyle(":focus-visible", { outline: `3px solid ${token("surface-focus")}`, outlineOffset: "3px" })
globalStyle("a", { color: "inherit", textUnderlineOffset: "0.2em", textDecorationThickness: "1px" })
globalStyle("a:hover", { color: token("surface-link-hover") })
