import { globalStyle, style } from "@vanilla-extract/css"
import { media, still } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// Terms with an explanation, from the draft's version 2 and round 9: a word in the text with a
// dotted underline and a filled "?" disc opens a note-paper bubble. Without script the bubble is
// a click popover, a slip at the bottom of the window; with script it sits at its trigger like a
// tooltip (`data-kr-tips`, set by the script).

export const term = style({
  font: "inherit",
  color: "inherit",
  background: "none",
  border: 0,
  padding: 0,
  margin: 0,
  textAlign: "inherit",
  cursor: "pointer",
  textDecoration: `underline dotted ${vars.surface.accent}`,
  textDecorationThickness: "2px",
  textUnderlineOffset: "0.26em",
  selectors: {
    "&:hover": { textDecorationStyle: "solid" },
    "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" },
    "&::after": {
      content: ['"?"', '"?" / ""'],
      display: "inline-grid",
      placeItems: "center",
      width: "1.5em",
      height: "1.5em",
      marginLeft: "0.32em",
      borderRadius: "50%",
      background: vars.surface.accent,
      color: vars.surface.onAccent,
      font: `${vars.weight.semibold} 0.72em/1 ${vars.font.information}`,
      verticalAlign: "0.14em",
    },
    "&:hover::after, &:focus-visible::after": { background: vars.surface.accentHover, scale: "1.12" },
  },
  "@media": {
    [media.motionOk]: {
      selectors: {
        "&::after": { transition: `background-color ${vars.motion.nudge} ${vars.motion.ease}, scale ${vars.motion.nudge} ${vars.motion.ease}` },
      },
    },
  },
})

globalStyle(`${still.replace("&", term)}::after`, { transition: "none" })

export const bubble = style({
  position: "fixed",
  inset: "auto 0.8889rem 1.2444rem 0.8889rem",
  margin: "0 auto",
  width: "min(29.3333rem, calc(100% - 1.7778rem))",
  maxHeight: "70vh",
  overflow: "auto",
  boxSizing: "border-box",
  padding: "1.0667rem 1.3333rem",
  border: 0,
  color: vars.color.ink,
  background: vars.texture.note,
  fontFamily: vars.font.information,
  fontSize: vars.step["0"],
  lineHeight: 1.5,
  textAlign: "start",
  boxShadow: vars.shadow.bubble,
  transform: "rotate(-0.5deg)",
  selectors: {
    "&::backdrop": { background: "rgba(22, 36, 47, 0.2)" },
    // At its trigger: placed by the script through --kr-bx and --kr-by, upright, no backdrop.
    "&[data-kr-tips]": {
      inset: "auto",
      left: 0,
      top: 0,
      margin: 0,
      transform: "none",
      translate: "var(--kr-bx, 0px) var(--kr-by, 0px)",
      width: "min(24rem, calc(100vw - 1.4rem))",
      maxHeight: "var(--kr-bh, 70vh)",
    },
    "&[data-kr-tips]::backdrop": { background: "transparent" },
  },
  "@media": {
    [media.motionOk]: {
      transition: `opacity ${vars.motion.open} ${vars.motion.ease}, translate ${vars.motion.open} ${vars.motion.ease}, overlay ${vars.motion.open} allow-discrete, display ${vars.motion.open} allow-discrete`,
      opacity: 0,
      translate: "0 0.7111rem",
      selectors: {
        // A popover fades in from below; at its trigger only its opacity changes.
        "&:popover-open": { opacity: 1, translate: "0 0", "@starting-style": { opacity: 0, translate: "0 0.7111rem" } },
        "&[data-kr-tips]": { transition: `opacity ${vars.motion.quick} ${vars.motion.ease}`, opacity: 0 },
        "&[data-kr-tips]:popover-open": {
          opacity: 1,
          translate: "var(--kr-bx, 0px) var(--kr-by, 0px)",
          "@starting-style": { opacity: 0, translate: "var(--kr-bx, 0px) var(--kr-by, 0px)" },
        },
      },
    },
  },
})

export const wide = style({
  width: "min(38rem, calc(100% - 1.7778rem))",
  maxHeight: "88vh",
  selectors: { "&[data-kr-tips]": { width: "min(38rem, calc(100vw - 1.4rem))" } },
})

globalStyle(`${bubble} p`, { margin: "0 0 0.6222rem" })

/** The explanation, paragraphs or a run of text; Close follows on a line of its own. */
export const body = style({ marginBottom: "0.6222rem" })

globalStyle(`${body} > p:last-child`, { marginBottom: 0 })
globalStyle(`${bubble} code`, { fontSize: "0.86em", overflowWrap: "anywhere" })

export const title = style({
  font: `${vars.weight.medium} ${vars.step["-2"]}/1.3 ${vars.font.information}`,
  letterSpacing: vars.caps.label,
  textTransform: "uppercase",
  color: vars.color.clayDeep,
})

export const close = style({
  font: `${vars.weight.medium} ${vars.step["-1"]} ${vars.font.information}`,
  color: vars.color.ink,
  background: "none",
  border: 0,
  padding: "0.1778rem 0",
  cursor: "pointer",
  textDecoration: "underline",
  textUnderlineOffset: "0.2em",
  selectors: {
    "&:focus-visible": { outline: `3px solid ${vars.color.blue}`, outlineOffset: "3px" },
    [`${wide} &`]: { position: "absolute", right: "1.1rem", top: "0.75rem" },
    // At its trigger the bubble closes when the pointer or the focus leaves; Close shows only once
    // a click has pinned it.
    [`${bubble}[data-kr-tips] &`]: { display: "none" },
    [`${bubble}[data-kr-pinned] &`]: { display: "inline" },
  },
})

globalStyle(`${wide} p`, { fontSize: vars.step["-1"] })

// Where popovers are not supported, the explanations stay on the page as plain text.
globalStyle(bubble, {
  "@supports": {
    "not selector(:popover-open)": {
      position: "static",
      width: "auto",
      maxWidth: "35.5556rem",
      maxHeight: "none",
      margin: "0 0 0.8889rem",
      padding: 0,
      background: "none",
      boxShadow: "none",
      transform: "none",
    },
  },
})
globalStyle(close, { "@supports": { "not selector(:popover-open)": { display: "none" } } })

// The still state of reduced motion, also where the page asks for it.
globalStyle(`${still.replace("&", bubble)}, ${still.replace("&", bubble)}[data-kr-tips]`, { transition: "none" })
