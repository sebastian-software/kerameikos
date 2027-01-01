import { createVar, globalStyle, keyframes, style } from "@vanilla-extract/css"
import { ios, ISLAND_SHRINK, media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"
import * as lockup from "../Lockup/Lockup.css"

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

/* ------------------------------------------------------------------------------------ island */

// The floating header of palamedes.dev (December 2026): an island of lightened paper over the
// page, held at the top while the reader scrolls. It is as wide as the page column; the paper
// starts 1.1 rem before the text line, so the logo inside starts on it. Every page but a
// product's home page shows the compact island; the home page opens with the bold one, which
// shrinks to the compact one with the scroll position (`useIsland.ts`).

/** How open the island is: 0 compact, 1 bold, and every share between while the page scrolls. */
const open = createVar()
/** The custom property behind `open`, without its `var()`, for the script that sets it. */
export const openProperty = open.slice("var(".length, -1)
/** A length `open` of the way from the compact size to the bold one. */
const by = (compact: string, bold: string) => `calc(${compact} + (${bold} - ${compact}) * ${open})`

/** From the paper's edge to the logo: the text line lies this far inside the paper. */
const lead = "1.1rem"
const tiny = "screen and (max-width: 22em)"
/** The air between the window's top edge and the paper. */
const air = by("0.7rem", "1rem")
const bar = by("3.5rem", "5rem")
const barNarrow = by("3.5rem", "4.2rem")
/** A share of `alpha` that grows as the island closes: none of it at the top of the home page. */
const risen = (alpha: number) => `calc(${alpha} * (1 - ${open}))`
/** Paper without transparency, for readers who ask for less of it. */
const solid = "rgb(250, 246, 239)"
const lessTransparency = "(prefers-reduced-transparency: reduce)"

/**
 * A blur of what lies behind. The prefixed property comes first: Lightning CSS, which builds the
 * sites, otherwise keeps it alone, and only Safari knows it.
 */
const blurred = (filter: string) => ({ WebkitBackdropFilter: filter, backdropFilter: filter }) as const

/**
 * The veil over the window's top edge (`HeaderVeil`). The page scrolls on through the air above the
 * paper; the veil dissolves it there and lets go behind the bar, so no line of text shows up a
 * second time over the header. It is a blur without a color of its own, because the ground beneath
 * changes from band to band. On iOS the island is docked (below), and there is no air to cover.
 */
export const veil = style({
  position: "fixed",
  zIndex: 99,
  insetInline: 0,
  top: 0,
  height: "calc(0.7rem + 3.5rem)",
  pointerEvents: "none",
  ...blurred("blur(18px)"),
  maskImage: "linear-gradient(#000 0.7rem, transparent)",
  "@media": {
    [lessTransparency]: { ...blurred("none"), background: solid },
  },
  "@supports": {
    [ios]: { display: "none" },
  },
})

/**
 * The island over the page. On iOS it is docked instead: a plain sheet in the color of the page's
 * ground, from the window's top edge down and from side to side.
 *
 * The page runs on behind the clock there, and Safari draws nothing that is fixed in that strip. It
 * only fills it with one flat color, the `background-color` of a fixed element at the top edge, as
 * wide as the window and without a `backdrop-filter`; `theme-color` does nothing since iOS 26. With
 * the page's own ground the strip and the bar are one sheet, over whichever band the reader is. It
 * is also the color Safari falls back to, above a pulled page and behind its own bar at the bottom.
 */
export const island = style({
  vars: { [open]: "0" },
  position: "fixed",
  zIndex: 100,
  insetInline: 0,
  // The air is an offset and not a padding: at the window's top edge lies the veil alone.
  top: air,
  width: `min(${vars.layout.page}, 100%)`,
  marginInline: "auto",
  // The island is the container the text line is measured in, as wide as the page column.
  containerType: "inline-size",
  paddingTop: 0,
  paddingBottom: 0,
  pointerEvents: "none",
  "@media": {
    [media.wide]: { paddingTop: 0, paddingBottom: 0, containerType: "inline-size" },
  },
  "@supports": {
    [ios]: {
      top: 0,
      width: "auto",
      // The sheet spans the window; what it holds stays as wide as the page column.
      marginInline: 0,
      paddingInline: `max(0px, (100% - ${vars.layout.page}) / 2)`,
      pointerEvents: "auto",
      backgroundColor: vars.surface.groundColor,
      // The bold sheet starts out as part of the page and rises from it while the page scrolls.
      boxShadow: `0 1px 0 rgba(68, 81, 90, ${risen(0.16)}), 0 16px 30px -22px rgba(40, 26, 12, ${risen(0.55)})`,
    },
  },
})

export const bold = style({ vars: { [open]: "1" } })

/** The island's paper: lightened, translucent over what scrolls beneath, with a light inner edge. */
export const sheet = style({
  position: "relative",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  marginInline: vars.layout.edge,
  pointerEvents: "auto",
  "::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    borderRadius: vars.radius.plate,
    background: "rgba(251, 248, 241, 0.7)",
    ...blurred("blur(18px) saturate(1.3)"),
    boxShadow: [
      "inset 0 0 0 1px rgba(255, 255, 255, 0.55)",
      "0 0 0 1px rgba(68, 81, 90, 0.12)",
      "0 16px 30px -22px rgba(40, 26, 12, 0.55)",
    ].join(", "),
  },
  "@media": {
    [media.wide]: { marginInline: `calc(${vars.layout.inset} - ${lead})` },
    [tiny]: { marginInline: "0.5rem" },
    // Where the reader asks for less transparency, the paper is solid.
    [lessTransparency]: { "::before": { ...blurred("none"), background: solid } },
  },
  "@supports": {
    // Docked, the header itself is the paper, and what it holds starts and ends on the text's lines.
    [ios]: {
      marginInline: vars.layout.edge,
      "::before": { display: "none" },
      "@media": { [media.wide]: { marginInline: vars.layout.inset } },
    },
  },
})

globalStyle(`${island} ${inner}`, {
  flex: "1 1 auto",
  minWidth: 0,
  maxWidth: "none",
  marginInline: 0,
  height: bar,
  paddingInline: `${by(lead, "1.4rem")} ${by("1rem", "1.3rem")}`,
  gap: "0.9rem",
  "@media": {
    [media.narrow]: {
      height: barNarrow,
      paddingInline: `${by(lead, "1rem")} ${by("1rem", "0.9rem")}`,
    },
    [tiny]: { paddingInline: "0.7rem 0.6rem", gap: "0.5rem" },
  },
  "@supports": { [ios]: { paddingInline: 0 } },
})

/** The lockup's three lengths, divided by `share` for the bold island. */
const lockupSize = (emblem: string, cap: string, gap: string, share?: number) => {
  const length = (value: string) => (share === undefined ? value : `calc(${value} / ${share})`)
  return { [lockup.emblem]: length(emblem), [lockup.cap]: length(cap), [lockup.gap]: length(gap) }
}
const size = ["2.55rem", "0.95rem", "0.75rem"] as const
const sizeNarrow = ["2.3rem", "0.8rem", "0.6rem"] as const

// The lockup in the island lies flat: the small mark and a name the bar holds.
globalStyle(`${island} ${lockup.root}`, {
  vars: lockupSize(...size),
  "@media": { [media.narrow]: { vars: lockupSize(...sizeNarrow) } },
})
globalStyle(`${island} ${lockup.seal}`, { filter: "none", translate: "none" })

// The bold island holds the medallion and the name larger, and shrinks the two as one picture. It
// scales them and leaves their lengths alone: Safari draws an SVG image at whole pixels only, so a
// wordmark that gets a new height in every frame keeps its size for a while, drifts, and jumps.

/** Small phones, where the bold lockup, the language and the menu do not fit in one row. */
const small = "screen and (max-width: 24em)"
/** The compact lockup's size as a share of the bold one's. */
const shrunk = 0.75
const shrunkNarrow = 0.8
/** The lockup's scale `open` of the way from the compact size to the bold one. */
const scaled = (share: number) => `calc(${share} + ${Number((1 - share).toFixed(4))} * ${open})`
const shrink = keyframes({ from: { scale: "1" }, to: { scale: String(shrunk) } })
const shrinkNarrow = keyframes({ from: { scale: "1" }, to: { scale: String(shrunkNarrow) } })

globalStyle(`${bold} ${lockup.root}`, {
  vars: lockupSize(...size, shrunk),
  transformOrigin: "0 50%",
  scale: scaled(shrunk),
  "@media": {
    [media.narrow]: { vars: lockupSize(...sizeNarrow, shrunkNarrow), scale: scaled(shrunkNarrow) },
    [small]: { vars: lockupSize(...sizeNarrow), scale: "none" },
  },
})

// On iOS the scroll position drives the scale without the script. Safari then runs it beside the
// scrolling itself, at the screen's full rate and also while the page is busy.
globalStyle(`${bold}:not([data-kr-motion="still"] *) ${lockup.root}`, {
  "@supports": {
    [`${ios} and (animation-timeline: scroll())`]: {
      "@media": {
        [media.motionOk]: {
          animationName: shrink,
          animationTimingFunction: "linear",
          animationFillMode: "both",
          animationTimeline: "scroll(root)",
          animationRange: `0 ${ISLAND_SHRINK}px`,
        },
        [`${media.narrow} and ${media.motionOk}`]: { animationName: shrinkNarrow },
        [`${small} and ${media.motionOk}`]: { animationName: "none" },
      },
    },
  },
})
