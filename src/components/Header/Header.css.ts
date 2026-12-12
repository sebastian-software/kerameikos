import { globalStyle, style } from "@vanilla-extract/css"
import { media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

// The header of the draft's round 10: it stands free on the page ground, without a bar or a
// shadow, with air above; emblem and wordmark on one axis on the left, the pages, GitHub and the
// language on the right. Below 1024 px the pages and GitHub move into a menu.

export const root = style({
  position: "relative",
  zIndex: 6,
  paddingTop: "0.55rem",
  color: vars.surface.ink,
  "@media": {
    [media.wide]: { paddingTop: "1.7rem", paddingBottom: "0.45rem", containerType: "inline-size" },
  },
})

export const inner = style({
  boxSizing: "border-box",
  maxWidth: vars.layout.page,
  height: "5.5556rem",
  marginInline: "auto",
  paddingInline: vars.layout.edge,
  display: "flex",
  alignItems: "center",
  gap: "1.3rem",
  "@media": {
    [media.wide]: { paddingInline: vars.layout.inset },
    [media.mediumHeader]: { gap: "1rem" },
    [media.narrow]: { height: "4.1rem", gap: "0.9rem" },
  },
})

const linkText = {
  font: `${vars.weight.medium} ${vars.step["-1"]}/1.2 ${vars.font.information}`,
} as const

export const nav = style({
  ...linkText,
  marginLeft: "auto",
  display: "flex",
  flexWrap: "nowrap",
  alignItems: "center",
  gap: "0 1.7rem",
  whiteSpace: "nowrap",
  "@media": {
    [media.mediumHeader]: { gap: "0 1.05rem" },
    [media.compactHeader]: { display: "none" },
  },
})

export const navLink = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.45rem",
  padding: "0.45rem 0 0.35rem",
  color: "inherit",
  textDecoration: "none",
  borderBottom: "1.5px solid transparent",
  selectors: {
    "&:hover": { color: vars.color.clayDeep, borderBottomColor: vars.color.clayLine },
    "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" },
  },
})

export const icon = style({ flex: "none", width: "1.05rem", height: "1.05rem" })

export const drop = style({ ...linkText, position: "relative", flex: "none" })

export const language = style({
  "@media": { [media.compactHeader]: { marginLeft: "auto" } },
})

export const menu = style({
  display: "none",
  "@media": { [media.compactHeader]: { display: "block" } },
})

export const summary = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.4rem",
  padding: "0.45rem 0 0.35rem",
  borderBottom: "1.5px solid transparent",
  cursor: "pointer",
  listStyle: "none",
  whiteSpace: "nowrap",
  selectors: {
    "&::-webkit-details-marker": { display: "none" },
    "&:hover": { color: vars.color.clayDeep },
    "&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "3px" },
  },
})

/** The menu's icon: three bars drawn with borders and a gradient. */
export const menuSummary = style({
  selectors: {
    "&::before": {
      content: '""',
      width: "1.05rem",
      height: "0.7rem",
      borderBlock: "1.6px solid currentColor",
      background: "linear-gradient(currentColor, currentColor) center / 100% 1.6px no-repeat",
    },
  },
  "@media": {
    [media.narrow]: {
      gap: 0,
      padding: "0.7rem 0.2rem",
      selectors: { "&::before": { width: "1.3rem", height: "0.85rem" } },
    },
  },
})

/** On phones the menu shows its icon alone; the word stays for assistive technology. */
export const menuWord = style({
  "@media": {
    [media.narrow]: {
      position: "absolute",
      width: 1,
      height: 1,
      overflow: "hidden",
      clipPath: "inset(50%)",
      whiteSpace: "nowrap",
    },
  },
})

export const list = style({
  position: "absolute",
  zIndex: 8,
  right: 0,
  top: "calc(100% + 0.45rem)",
  minWidth: "11.5rem",
  margin: 0,
  padding: "0.4rem",
  listStyle: "none",
  background: vars.texture.paper,
  boxShadow: vars.shadow.menu,
})

export const item = style({
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  padding: "0.5rem 0.7rem",
  color: vars.color.ink,
  textDecoration: "none",
  whiteSpace: "nowrap",
  selectors: {
    "a&:hover": { background: "rgba(169, 75, 41, 0.1)", color: vars.color.clayDeep },
    "a&:focus-visible": { outline: `3px solid ${vars.surface.focus}`, outlineOffset: "-3px" },
  },
})

export const current = style({
  fontWeight: vars.weight.semibold,
  selectors: {
    "&::after": { content: '"✓" / ""', marginLeft: "auto", color: vars.color.clayDeep },
  },
})

export const unavailable = style({ color: vars.color.ink2 })

globalStyle(`${unavailable} small`, { fontSize: vars.step["-2"], fontWeight: vars.weight.regular })
